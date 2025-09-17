let video = document.querySelector("video");
let recorderBtnCont = document.querySelector(".record-btn-count");
let recordBtn = document.querySelector(".record-btn");
let captureBtnCout = document.querySelector(".capture-btn-count");
let captureBtn = document.querySelector(".capture-btn");
let transparentColor = "transparent";

let recordFlag = false;
let recorder;

let chunks = [];

let constraints ={
    video: true,
    audio: false,
}

navigator.mediaDevices.getUserMedia(constraints)
.then((stream) => {
    video.srcObject = stream;
   
    recorder = new MediaRecorder(stream);
    recorder.addEventListener("start", (e) => {
        chunks = [];
})
recorder.addEventListener("dataavailable", (e) => {
    chunks.push(e.data);

})
recorder.addEventListener("stop", (e) => {
    let blob = new Blob(chunks, {type: 'video/mp4'});
    let videoURL = URL.createObjectURL(blob);
    let a = document.createElement("a");
    a.href = videoURL;
    a.download = "stream.mp4";
    a.click();
})

recorderBtnCont.addEventListener("click", (e) => {
    if(!recorder) return;
    recordFlag = !recordFlag;
    if(recordFlag){
        recorder.start();
        recordBtn.classList.add("scale-record");
        startTimer();
    }else{
       recorder.stop();
       recordBtn.classList.remove("scale-record");
       stopTimer();
    }

    })
});

let timerID;
let counter = 0;
let timer = document.querySelector(".timer");
function startTimer() {
    timer.style.display = "block";
    function displayTime(){
        let totolSeconds = counter;
        let hours = Number.parseInt(totolSeconds / 3600);
        totolSeconds %= 3600;
        let minutes = Number.parseInt(totolSeconds / 60);
        totolSeconds %= 60;
        let seconds = totolSeconds;

        hours = (hours < 10)? `0 ${hours}`: hours;
        minutes = (minutes < 10)? `0 ${minutes}`: minutes;
        seconds = (seconds < 10)? `0 ${seconds}`: seconds;


        timer.innerText = `${hours}:${minutes}:${seconds}`;
        counter++;

    }
    timerID = setInterval(displayTime, 1000);
}

function stopTimer() {
    clearInterval(timerID);
    timer.innerText = "00:00:00";
    timer.style.display = "none";
    
}

captureBtnCout.addEventListener("click", (e) => {
    captureBtnCout.classList.toggle("scale-capture");
    let canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    let imageURL = canvas.toDataURL("image/jpeg", 1.0);
    let tool = canvas.getContext("2d");

    tool.drawImage(video, 0, 0, canvas.width, canvas.height);
    tool.fillStyle = transparentColor;
    tool.fillRect(0, 0, canvas.width, canvas.height);
    let a = document.createElement("a");
    a.href = imageURL;
    a.download = "Image.jpeg";
    a.click();
    setTimeout(() => {
        captureBtn.classList.remove("scale-capture");
    },500);


})

let filter = document.querySelector(".filter-layer");
let allFilter = document.querySelectorAll(".filter");
allFilter.forEach((filterElement) => {
    filterElement.addEventListener("click", (e) => {
        transparentColor= getComputedStyle(filterElement).getPropertyValue("background-color");
        filter.style.backgroundColor = transparentColor;
    })
})