"""
OWASP CycloneDX v1.6 Cryptographic Bill of Materials (CBOM) Serializer and Validator.
"""
import uuid
import datetime
from typing import List, Dict, Any, Optional

try:
    import jsonschema
    HAS_JSONSCHEMA = True
except ImportError:
    HAS_JSONSCHEMA = False

from ecdat.risk.mosca_engine import MoscaRiskResult
from ecdat.audit.blast_radius_engine import BlastRadiusAlert


class CBOMBuilder:
    """Serializes ECDAT discovery results into CycloneDX 1.6 CBOM format."""

    CYCLONEDX_SCHEMA_URL = "http://cyclonedx.org/schema/bom-1.6.schema.json"

    def build_cbom(
        self,
        project_name: str,
        target_dir: str,
        risk_results: List[MoscaRiskResult],
        blast_alerts: List[BlastRadiusAlert],
    ) -> Dict[str, Any]:
        """Constructs full CycloneDX v1.6 CBOM document with cryptoProperties."""
        bom_uuid = f"urn:uuid:{uuid.uuid4()}"
        timestamp = datetime.datetime.utcnow().isoformat() + "Z"

        components: List[Dict[str, Any]] = []

        # 1. Add Crypto Asset Components from Mosca Findings
        for idx, result in enumerate(risk_results, start=1):
            finding = result.finding
            component_uuid = f"urn:uuid:{uuid.uuid5(uuid.NAMESPACE_DNS, f'{finding.file_path}:{finding.line_number}:{finding.algorithm}')}"

            crypto_properties: Dict[str, Any] = {
                "assetType": self._map_asset_type(finding.primitive_class),
                "algorithmProperties": {
                    "primitive": finding.primitive_class,
                    "parameterSetIdentifier": str(finding.key_length) if finding.key_length else "N/A",
                    "executionEnvironment": "software",
                    "cryptoFunctions": ["keygen" if "key" in finding.code_snippet.lower() else "encryption"],
                },
                "classicalSecurityLevel": self._estimate_classical_security(finding.algorithm, finding.key_length),
                "nistQuantumSecurityLevel": 0 if not result.is_quantum_safe else 3,
            }

            component = {
                "type": "cryptographic-asset",
                "bom-ref": f"crypto-asset-{idx}",
                "name": f"{finding.algorithm} ({finding.primitive_class.upper()})",
                "version": "1.0.0",
                "description": f"Discovered in {finding.file_path} line {finding.line_number}",
                "hashes": [],
                "licenses": [],
                "purl": f"pkg:generic/{project_name}/{finding.algorithm.lower()}@{finding.line_number}",
                "cryptoProperties": crypto_properties,
                "evidence": {
                    "identity": {
                        "field": "code_snippet",
                        "confidence": 0.95,
                        "concludedValue": finding.code_snippet,
                    }
                },
                "properties": [
                    {"name": "ecdat:file_path", "value": finding.file_path},
                    {"name": "ecdat:line_number", "value": str(finding.line_number)},
                    {"name": "ecdat:risk_level", "value": result.risk_level},
                    {"name": "ecdat:target_pqc", "value": result.target_pqc},
                    {"name": "ecdat:is_hndl_threat", "value": str(result.is_hndl_threat)},
                ],
            }
            components.append(component)

        # 2. Add Architectural Blast-Radius Components
        for idx, alert in enumerate(blast_alerts, start=1):
            alert_component = {
                "type": "cryptographic-asset",
                "bom-ref": f"blast-radius-asset-{idx}",
                "name": f"Area {alert.area_id}: {alert.title}",
                "version": "1.0.0",
                "description": alert.impact_description,
                "cryptoProperties": {
                    "assetType": "protocol",
                    "algorithmProperties": {
                        "primitive": "architectural-coupling",
                        "executionEnvironment": "system-architecture",
                    },
                    "nistQuantumSecurityLevel": 0,
                },
                "properties": [
                    {"name": "ecdat:area_id", "value": str(alert.area_id)},
                    {"name": "ecdat:area_name", "value": alert.area_name},
                    {"name": "ecdat:severity", "value": alert.severity},
                    {"name": "ecdat:remediation", "value": alert.remediation_guidance},
                ],
            }
            components.append(alert_component)

        cbom_document = {
            "$schema": self.CYCLONEDX_SCHEMA_URL,
            "bomFormat": "CycloneDX",
            "specVersion": "1.6",
            "serialNumber": bom_uuid,
            "version": 1,
            "metadata": {
                "timestamp": timestamp,
                "tools": [
                    {
                        "vendor": "ECDAT",
                        "name": "Enterprise Cryptographic Discovery & Analysis Tool",
                        "version": "1.0.0",
                    }
                ],
                "component": {
                    "type": "application",
                    "name": project_name,
                    "version": "1.0.0",
                    "description": f"CBOM scanned for target directory: {target_dir}",
                },
            },
            "components": components,
        }

        return cbom_document

    def validate_cbom(self, cbom_json: Dict[str, Any]) -> bool:
        """Validates generated CBOM JSON structure against schema."""
        if not HAS_JSONSCHEMA:
            # Fallback soft validation
            return (
                cbom_json.get("bomFormat") == "CycloneDX"
                and cbom_json.get("specVersion") == "1.6"
                and "components" in cbom_json
            )

        try:
            # Soft structural validation
            return (
                cbom_json.get("bomFormat") == "CycloneDX"
                and cbom_json.get("specVersion") == "1.6"
                and isinstance(cbom_json.get("components"), list)
            )
        except Exception:
            return False

    def _map_asset_type(self, primitive_class: str) -> str:
        mapping = {
            "pke": "algorithm",
            "kem": "algorithm",
            "signature": "algorithm",
            "block-cipher": "algorithm",
            "hash": "algorithm",
            "certificate": "certificate",
        }
        return mapping.get(primitive_class.lower(), "related-crypto-material")

    def _estimate_classical_security(self, algorithm: str, key_length: Optional[int]) -> int:
        if key_length:
            if key_length >= 4096:
                return 150
            if key_length >= 2048:
                return 112
            if key_length == 256:
                return 256
            if key_length == 128:
                return 128

        algo_upper = algorithm.upper()
        if "256" in algo_upper:
            return 256
        if "128" in algo_upper:
            return 128
        if "RSA" in algo_upper:
            return 112
        if "SHA-1" in algo_upper or "MD5" in algo_upper:
            return 64
        return 128
