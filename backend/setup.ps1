# Quick Install Script for Backend

Write-Host "🚀 Installing Backend Dependencies..." -ForegroundColor Cyan
Write-Host ""

# Navigate to backend
Set-Location "c:\wear2rest 2.0\Wear2RestNew\backend"

# Install all dependencies
npm install express mongoose bcryptjs jsonwebtoken cors dotenv qrcode

Write-Host ""
Write-Host "✅ Dependencies installed!" -ForegroundColor Green
Write-Host ""
Write-Host "📦 Installed packages:" -ForegroundColor Yellow
Write-Host "  - express (API framework)" -ForegroundColor White
Write-Host "  - mongoose (MongoDB driver)" -ForegroundColor White
Write-Host "  - qrcode (QR code generator)" -ForegroundColor White  
Write-Host "  - jwt, bcrypt, cors, dotenv" -ForegroundColor White
Write-Host ""
Write-Host "🎨 Generating QR codes..." -ForegroundColor Cyan
node utils/qrCodeGenerator.js

Write-Host ""
Write-Host "✨ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Create .env file with MongoDB URI" -ForegroundColor White
Write-Host "2. Run: npm run dev" -ForegroundColor White
Write-Host "3. Test API at http://localhost:5000" -ForegroundColor White
Write-Host ""
