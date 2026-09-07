import jwt
import hashlib

# Mock JWT Auth Handler triggering Area 2 Blast Radius Alert
RSA_PRIVATE_KEY = "-----BEGIN RSA PRIVATE KEY-----\nMIIEowIBAAKCAQEA..."

def generate_session_cookie(user_id: str) -> str:
    payload = {"sub": user_id, "role": "patient_genomics", "scope": "full"}
    # Asymmetric JWT RS256 token inflation
    token = jwt.encode(payload, RSA_PRIVATE_KEY, algorithm="RS256")
    
    # Legacy MD5 hash usage
    session_hash = hashlib.md5(user_id.encode()).hexdigest()
    
    return token
