# List available recipes
default:
    @just --list

# Serve the site at http://localhost:8080
dev:
    python3 -m http.server 8080
