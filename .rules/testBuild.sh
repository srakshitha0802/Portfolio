#!/bin/bash

VITE_TEMP="node_modules/.vite-temp"
if [ -L "$VITE_TEMP" ]; then
    rm "$VITE_TEMP"
    mkdir -p "$VITE_TEMP"
elif [ ! -e "$VITE_TEMP" ]; then
    mkdir -p "$VITE_TEMP"
fi

# Determine the output directory. Fallback to local temporary directory if /workspace is not writeable.
OUT_DIR="/workspace/.dist"
if ! mkdir -p "$OUT_DIR" 2>/dev/null; then
    OUT_DIR="node_modules/.vite-temp/dist"
    mkdir -p "$OUT_DIR"
fi

OUTPUT=$(npx vite build --minify false --logLevel error --outDir "$OUT_DIR" 2>&1)
EXIT_CODE=$?

if [ $EXIT_CODE -ne 0 ]; then
    echo "$OUTPUT"
fi

exit $EXIT_CODE
