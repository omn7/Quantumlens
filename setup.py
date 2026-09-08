from setuptools import setup, find_packages

setup(
    name="quantumlens",
    version="1.0.0",
    description="QuantumLens - Enterprise Cryptographic Discovery & PQC Analysis Tool",
    author="QuantumLens Team",
    packages=find_packages(),
    include_package_data=True,
    install_requires=[
        "typer>=0.9.0",
        "fastapi>=0.100.0",
        "uvicorn>=0.22.0",
        "requests>=2.28.0",
        "pydantic>=2.0.0",
        "pyelftools>=0.29",
        "pefile>=2023.2.7",
        "rich>=13.0.0",
        "jsonschema>=4.17.0",
    ],
    entry_points={
        "console_scripts": [
            "quantumlens=quantum_lens.cli:main",
            "qlens=quantum_lens.cli:main",
        ],
    },
)
