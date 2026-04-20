#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const envFile = path.join(projectRoot, '.env');
const samplesFile = path.join(projectRoot, 'data', 'samples.json');

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return;
  }

  const content = fs.readFileSync(filePath, 'utf8');

  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    const separatorIndex = trimmed.indexOf('=');

    if (separatorIndex === -1) {
      continue;
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    let value = trimmed.slice(separatorIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

function validateConfig() {
  if (!fs.existsSync(samplesFile)) {
    throw new Error(`Samples file not found at ${samplesFile}`);
  }

  if (!process.env.WEBHOOK_URL) {
    throw new Error(`WEBHOOK_URL is not set. Define it in ${envFile}.`);
  }
}

function readSamples() {
  const raw = fs.readFileSync(samplesFile, 'utf8');
  const samples = JSON.parse(raw);

  if (!Array.isArray(samples)) {
    throw new Error('Sample data must be a JSON array.');
  }

  return samples;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function sendSample(sample) {
  const { id, source, message } = sample;

  console.log(`Sending test case #${id} (${source})...`);

  const response = await fetch(process.env.WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ source, message }),
  });

  const responseBody = await response.text();

  console.log(`Response status: ${response.status}`);
  console.log('Response body:');
  console.log(responseBody);
  console.log('');
}

async function main() {
  loadEnvFile(envFile);
  validateConfig();

  const samples = readSamples();

  for (const sample of samples) {
    await sendSample(sample);
    await sleep(1000);
  }
}

main().catch((error) => {
  console.error(`Error: ${error.message}`);
  process.exit(1);
});
