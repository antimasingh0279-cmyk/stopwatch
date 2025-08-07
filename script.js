// var hr=0;
// var min=0;

var sec=60;
var count=100;
var timer=false;

function startbutton() {
    timer=true;
    stopwatch();
}
function resetbutton(){
    timer=false;
    document.getElementById("count").innerHTML="00";
    document.getElementById("sec").innerHTML="00"

}
function stopbutton(){
    timer=false
}

function stopwatch(){
    if(timer==true){
        count=count-1;
        if(count==-1){
            sec=sec-1;
            count=100;
        }
        if(sec==-1){
            sec=60;
            return false;
            
        }
        if(sec==0){
            $(document).ready(function(){
                $("#time").hide()
                $(".box").css("display","block")
            })
        }
        

        

        // document.getElementById("count").innerHTML=count;
        document.getElementById("count").innerHTML=count;
        document.getElementById("sec").innerHTML=sec;

        setTimeout(stopwatch,10);

    }
    
   

}

