 let imgBox = document.getElementById('imgBox');
        let qrImage = document.getElementById('qrImage');
        let qrText = document.getElementById('qrText');

        function generateQR(){
            if(qrText.value.length > 0){  // it means input is not empty.
                qrImage.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + encodeURIComponent(qrText.value); // The generated QR image will appear in the <img id="qrImage"> element because we’re setting its src
                imgBox.classList.add('show-img');
            } else {
                qrText.classList.add('error');
                setTimeout(() => {
                    qrText.classList.remove('error');
                }, 1000);
            }
        }



