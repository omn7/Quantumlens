import socket
import ssl

# Mock Network Telemetry Service triggering Area 3 Blast Radius Alert
def setup_telemetry_socket():
    # Unfragmented UDP Socket
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    sock.bind(("0.0.0.0", 9999))
    
    # Standard SSL Context without RFC 8879 Certificate Compression
    ssl_context = ssl.create_default_context(ssl.Purpose.CLIENT_AUTH)
    return sock, ssl_context
