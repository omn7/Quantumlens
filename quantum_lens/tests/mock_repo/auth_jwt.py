import jwt
import hashlib

RSA_PRIVATE_KEY = "-----BEGIN RSA PRIVATE KEY-----\nMIIEowIBAAKCAQEA..."

def generate_session_cookie(user_id: str) -> str:
    payload = {"sub": user_id, "role": "patient_genomics", "scope": "full"}
    token = jwt.encode(payload, RSA_PRIVATE_KEY, algorithm="RS256")
    session_hash = hashlib.md5(user_id.encode()).hexdigest()
    return token
