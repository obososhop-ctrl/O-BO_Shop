console.log("O'Bo_Shop loaded 🚀");

const vouchers = document.querySelectorAll('.voucher');

vouchers.forEach((voucher) => {
  voucher.addEventListener('mouseenter', () => {
    voucher.style.transform = 'scale(1.05)';
  });

  voucher.addEventListener('mouseleave', () => {
    voucher.style.transform = 'scale(1)';
  });
});

function openPoster() {
  document.getElementById('posterPopup').style.display = 'flex';
}

function closePoster() {
  document.getElementById('posterPopup').style.display = 'none';
}
function openFidelity(){
    document.getElementById("fidelityPopup").style.display = "flex";
}

function closeFidelity(){
    document.getElementById("fidelityPopup").style.display = "none";
}