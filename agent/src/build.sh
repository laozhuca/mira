#!/bin/sh
set -eu
esbuild src/avatar-rig.js --bundle --format=esm --minify --outfile=rig.js
