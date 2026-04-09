$ErrorActionPreference = "Stop"
$nodeVersion = "v20.11.1"
$url = "https://nodejs.org/dist/$nodeVersion/node-$nodeVersion-win-x64.zip"
$zipFile = "node.zip"
$extractPath = "node_portable"

if (-not (Test-Path "$extractPath\node-$nodeVersion-win-x64\node.exe")) {
    Write-Host "Downloading Portable Node.js..."
    Invoke-WebRequest -Uri $url -OutFile $zipFile
    Write-Host "Extracting Node.js..."
    Expand-Archive -Path $zipFile -DestinationPath $extractPath -Force
    Remove-Item $zipFile
}

# Add portable node to the current session's path
$env:Path = "$PWD\$extractPath\node-$nodeVersion-win-x64;" + $env:Path

Write-Host "Node version:"
node -v
Write-Host "NPM version:"
npm -v

Write-Host "Installing Frontend packages..."
cd frontend
npm install

Write-Host "Starting Frontend Server..."
npm run dev
