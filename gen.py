import qrcode
# Simple QR code
img = qrcode.make("https://ghassan.online/cisco")
img.save("basic_qr.png")