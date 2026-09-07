"""
Mosca's Theorem Risk Engine and Crypto-Agility Scorer.
Evaluates X + Y > Z inequality and calculates agility metric (0-100).
"""
from typing import List, Dict, Any, Optional

from ecdat.config import (
    DEFAULT_SHELF_LIFE_X,
    DEFAULT_MIGRATION_TIME_Y,
    DEFAULT_CRQC_TIMELINE_Z,
    PQC_MIGRATION_MAP,
)
from ecdat.scanner.ast_scanner import ASTScanFinding


class MoscaRiskResult:
    """Dataclass holding Mosca risk evaluation and agility score for findings."""

    def __init__(
        self,
        finding: ASTScanFinding,
        shelf_life_x: float,
        migration_time_y: float,
        crqc_timeline_z: float,
    ):
        self.finding = finding
        self.shelf_life_x = shelf_life_x
        self.migration_time_y = migration_time_y
        self.crqc_timeline_z = crqc_timeline_z

        self.sum_xy = round(shelf_life_x + migration_time_y, 2)
        self.is_hndl_threat = self.sum_xy > crqc_timeline_z

        # Target PQC mapping lookup
        algo_key = finding.algorithm.upper()
        pqc_info = self._lookup_pqc_mapping(algo_key)
        self.target_pqc = pqc_info["target"]
        self.is_quantum_safe = pqc_info["quantum_safe"] == "True"

        # Risk Classification
        if self.is_hndl_threat and not self.is_quantum_safe:
            self.risk_level = "CRITICAL (HNDL Active)"
        elif not self.is_quantum_safe:
            self.risk_level = "HIGH (Vulnerable)"
        else:
            self.risk_level = "LOW (Quantum Compliant)"

    def _lookup_pqc_mapping(self, algo_key: str) -> Dict[str, str]:
        for k, v in PQC_MIGRATION_MAP.items():
            if k.upper() in algo_key or algo_key in k.upper():
                return v

        if "RSA" in algo_key:
            return PQC_MIGRATION_MAP["RSA-2048"]
        if "EC" in algo_key:
            return PQC_MIGRATION_MAP["ECDSA-P256"]
        if "AES" in algo_key:
            return PQC_MIGRATION_MAP["AES-128-CBC"]
        if "MD5" in algo_key or "SHA-1" in algo_key or "SHA1" in algo_key:
            return PQC_MIGRATION_MAP["SHA-1"]

        return {
            "target": "NIST FIPS 203 (ML-KEM-768)",
            "type": "asymmetric",
            "pqc_class": "kem",
            "quantum_safe": "False",
        }

    def to_dict(self) -> Dict[str, Any]:
        return {
            "file_path": self.finding.file_path,
            "line_number": self.finding.line_number,
            "code_snippet": self.finding.code_snippet,
            "algorithm": self.finding.algorithm,
            "primitive_class": self.finding.primitive_class,
            "shelf_life_x": self.shelf_life_x,
            "migration_time_y": self.migration_time_y,
            "crqc_timeline_z": self.crqc_timeline_z,
            "sum_xy": self.sum_xy,
            "is_hndl_threat": self.is_hndl_threat,
            "risk_level": self.risk_level,
            "target_pqc": self.target_pqc,
            "is_quantum_safe": self.is_quantum_safe,
        }


class MoscaEngine:
    """Engine for evaluating Mosca's Theorem (X+Y>Z) and system Crypto-Agility."""

    def evaluate_findings(
        self,
        findings: List[ASTScanFinding],
        shelf_life_x: float = DEFAULT_SHELF_LIFE_X,
        migration_time_y: float = DEFAULT_MIGRATION_TIME_Y,
        crqc_timeline_z: float = DEFAULT_CRQC_TIMELINE_Z,
    ) -> List[MoscaRiskResult]:
        """Evaluates Mosca Theorem for all findings."""
        results: List[MoscaRiskResult] = []
        for finding in findings:
            result = MoscaRiskResult(
                finding=finding,
                shelf_life_x=shelf_life_x,
                migration_time_y=migration_time_y,
                crqc_timeline_z=crqc_timeline_z,
            )
            results.append(result)
        return results

    def calculate_crypto_agility_score(
        self, findings: List[ASTScanFinding], risk_results: List[MoscaRiskResult]
    ) -> float:
        """Calculates system Crypto-Agility Index (0 to 100)."""
        if not findings:
            return 100.0

        total_findings = len(findings)
        
        # Criterion 1: Quantum Compliance (40 points)
        quantum_safe_count = sum(1 for r in risk_results if r.is_quantum_safe)
        quantum_score = (quantum_safe_count / total_findings) * 40.0

        # Criterion 2: Configuration Agility (30 points)
        config_count = sum(1 for f in findings if f.is_variable or "config" in f.code_snippet.lower())
        config_score = (config_count / total_findings) * 30.0

        # Criterion 3: Primitive Abstraction (30 points)
        abstract_count = sum(
            1 for f in findings if "getInstance" in f.code_snippet or "Factory" in f.code_snippet
        )
        abstract_score = (abstract_count / total_findings) * 30.0

        total_score = quantum_score + config_score + abstract_score
        return round(min(100.0, max(0.0, total_score)), 1)
