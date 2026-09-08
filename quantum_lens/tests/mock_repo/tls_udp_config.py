import socket
import ssl

def setup_telemetry_socket():
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    sock.bind(("0.0.0.0", 9999))
    ssl_context = ssl.create_default_context(ssl.Purpose.CLIENT_AUTH)
    return sock, ssl_context
