let heart = document.querySelector('.heart')
let card = document.querySelector('.card')
let box = document.querySelector('#box')
heart.addEventListener('click',function(){
    card.setAttribute("style","opacity:0");
    let x = document.createElement("audio");
     x.setAttribute("src", "qlx.mp3");
     x.setAttribute("autoplay","autoplay");

// 打字效果
let i =0
let str = 'Hello Miss sol? Miss rhea? Miss bentazar?, Good evening or Good day po sayo kung anong oras mo ito binabasa. Actually I dont know where to start or where do i begin e, I just wanted to let this out kase as time goes by, i cant focus na. Everyday, lalo na every night, this feelings is starting to occupied my mind thats why right now, i want it to let it out. Honestly, it’s not easy for me to put this into words lalo na I cant express myself properly, but I feel like you deserve to know the truth. Do you still remember the day you confessed to me? Kasi ako oo, july 23, 9:47 pm (wow, alang alala HAHAHAHAHA). Its almost 1 month and half simula nung nag confess ka, hindi ko alam kung bakit pero tanda ko sya. I actually dont know if you still like me until now but i just want this to let it out and give you my respond to your confession before, Im sorry if it tooks so long. The truth is I like you po, na figured ko na sa sarili ko katulad nalang ng pag bigay ng gift. Sa totoo lang, Im not like that, yes i love giving gifts pero hindi ako nagbibigay ng gift sa hindi ko intresado lalo na kung bibigyan ko pa ng effort. Thats my first hint na na-figure ko sa sarili ko na gusto kita. Second hint is yung, as the days goes by I find myself looking forward to every moment I get to talk to you, even in the smallest ways kahit sa chats lang. Third hint is yung I like the way you make even ordinary days feel happy. You probably dont realize it, but you have this way of making people feel seen and appreciated and Im one of those people who is lucky enough to experience that. Basta, there is so many hints sa sarili ko na gusto kita and not just a simple crush. If youre wondering why i like you, its not because of your appearance, your fam wealth, or yung galing mo sa acads, no po, none of those things. I just like you, do i need a reason pa ba? Kasi madami like, I love how you making me feel comfortable and happy, i love your yaps, your kindness, you make me smile even on my worst days, you make me excited to look forward sa panibagong araw, you still choose to understand others kahit na inaway ka, yung pagka genuine mo, those little things that you do to other people. There is so many reasons why but the best of all, I like you simply because its YOU. As the day goes by and getting to know you more nahuhulog lang ako lalo. Actually ayoko kong malaman mo but i just cant keeping it from myself anymore. There are things that Im scared about like I dont know what will happen after you read this kasi katulad nga po ng sinabi ko na Im not sure if you still like me and even if you do, hindi ko pa din alam kase naaalala ko na sabi mo na you are not ready for relationship and you have something to obtain or fix sa sarili mo bago pumasok sa rs and I respect that po, kaya Im not sure what will happen from now on, maybe things will get awkward? Well.. ayun lang naman, i just wanted to let you know that you are special to me, I also want to let out my feelings kasi its keeping me awake every night :33'
let strp = ''

function print()
{
 if(str[i]=='<')
 {
     document.getElementById("box").innerHTML=strp+"<br><br>+'|'";
     strp+="<br><br>";
 }
 else
 {
     strp+=str[i];
     box.innerHTML=strp + '|';
 }
 i++;
}
setTimeout(() => {
    let printid=setInterval(() => {
        print();
        if(i==str.length)
        clearInterval(printid);
        },65);  // 190毫秒打一个字，其实细心发现的话，这个项目还是有个小小的bug，无法用语言描述这个bug，如果你想优化的话 有一种简单的方法就是调快打字的速度，这样那个bug看起来就不会很明显,我太菜了 不会改那个bug
}, 5200);  //5500毫秒开始打字
// 背景出现
function appearBackground(){
setTimeout(()=>{
box.style.opacity=1
},1500)
}
appearBackground()

})