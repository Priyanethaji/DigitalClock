let ampm = document.getElementById('ampm');

function displayTime(){
  
let dateTime = new Date();
let hr = dateTime.getHours();
let min = test(dateTime.getMinutes());
let sec = test(dateTime.getSeconds());

if(hr>12){
    hr = hr-12;
    ampm.innerHTML='pm';
}

document.getElementById('hours').innerHTML = hr;
document.getElementById('mins').innerHTML = min;
document.getElementById('seconds').innerHTML = sec;
}

function test(num){
    return num <10?"0"+num:num;
}
setInterval(displayTime,500)