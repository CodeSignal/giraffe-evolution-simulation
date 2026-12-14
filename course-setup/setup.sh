#!/bin/sh

# Fitness course base task. Other courses select their own unit.
PRACTICE_UNIT=fitness

mkdir -p bespoke-simulation
cd bespoke-simulation

(
  set -e
  if [ "$APP_ENVIRONMENT" = "staging" ]; then
    RELEASE_URL=https://github.com/CodeSignal/giraffe-evolution-simulation/releases/download/prerelease/release.tar.gz
  else
    RELEASE_URL=https://github.com/CodeSignal/giraffe-evolution-simulation/releases/latest/download/release.tar.gz
  fi

  if wget -q "$RELEASE_URL" -O release.tar.gz; then
    tar -xzf release.tar.gz
    rm release.tar.gz
    printf '{"unit":"%s"}\n' "$PRACTICE_UNIT" > dist/practice-config.json
    cd dist
    npm run start:prod
  else
    rm -f release.tar.gz
    git clone --depth 1 https://github.com/CodeSignal/giraffe-evolution-simulation src
    cd src
    npm install
    npm run build
    printf '{"unit":"%s"}\n' "$PRACTICE_UNIT" > dist/practice-config.json
    npm run preview -- --port 3000
  fi
) > /tmp/simulation.log 2>&1 &

touch /tmp/setup_complete /tmp/.setup_finished
