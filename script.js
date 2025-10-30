
(function () {
    const wheel = document.querySelector('.spin-wheel-div');
    const startButton = document.querySelector('.spin-wheel-button');
    const display = document.querySelector('.display-value');
    let deg = 0;
    let segmentSize = 60;
    let segmentSymbolName = {
        0: "WIN",
        1: "WIN"
    }

    const handleWin = (actualDeg) => {
        const winningSymbolNr = Math.ceil(actualDeg / segmentSize);
        // to show win/lose result on page. Comment it if you dont want to print win/loss.
        // display.innerHTML = segmentSymbolName[winningSymbolNr];
        $('.popup-screen-2').removeClass('dsp-none');
        $('.spin-wheel-button').addClass('dsp-none');

        //confetti effect shows when user wins the spin-wheel game
        tsParticles.load("tsparticles", {
            particles: {
                color: {
                    value: ["#0000ff", "#00ff00"],
                },
            },
            preset: "confetti",
        });
    }

    if (startButton) {
        display.innerHTML = " ";
        startButton.addEventListener('click', () => {
            startButton.style.pointerEvents = 'none';
            // deg = 5040;
            deg = Math.floor(5040 + Math.random() * 2);
            wheel.style.transition = 'all 10s ease-in-out';
            wheel.style.transform = `rotate(${deg}deg)`;
            wheel.classList.add('blur');
        });
    }

    wheel.addEventListener('transitionend', () => {
        wheel.classList.remove('blur');
        startButton.style.pointerEvents = 'auto';
        wheel.style.transition = 'none';
        const actualDeg = deg % 360;
        wheel.style.transform = `rotate(${actualDeg}deg)`;
        handleWin(actualDeg);
    });
})();

// --------------------------------------------------

// ============== Show-Hide Functionality ============
$(document).ready(function () {
    $('.spin-wheel-section').removeClass('dsp-none');

    $('.spin-wheel-button').addClass('dsp-none');

    $('#showHide').click(function () {

        $(".popup-screen-1").animate({
            width: "toggle"
        });

        $('.spin-wheel-button').removeClass('dsp-none');

    });

    $('.popup-cancel-div').on('click', function () {

        $('.popup-background1').toggleClass('dsp-none');
        
    })
    
    //when user click on 'try luck' popup, spin-wheel show-up
    $('#wheel-icon-popup-btn').on('click', function(){
        $('.popup-background1').toggleClass('dsp-none');
    
    })

    //To prevent form to submit for action
    $('#showHide').on('click',function(e){
        e.preventDefault()
    })

    //When user click outside popup-field, It will redirect to 'try-luck' button 
    // $('.popup-background1').on('click', function(e){
    //     $('.wheel-popup-parent-div').addClass('dsp-none');
    //     $('.popup-background1').css({"background-color" : "#fff"})
    //     e.stopPropagation();
    // })
    
    
});

//Coupon code text copy 
function copyText(element) {
    var $temp = $("<input>");
    $("body").append($temp);
    $temp.val($(element).text()).select();
    document.execCommand("copy");
    $temp.remove();

    //Text change to 'copied' after its being copied
    var btn = document.getElementById("copyBtn");
    btn.value = 'Copy'; // will just add a hidden value
    btn.innerHTML = 'Copied';
}
// ---------------------------------------------------





