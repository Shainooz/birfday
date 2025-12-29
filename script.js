{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww10960\viewh8640\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 let score = 0;\
\
function createHeart() \{\
  const heart = document.createElement("div");\
  heart.classList.add("heart");\
  heart.innerHTML = "\uc0\u10084 \u65039 ";\
\
  heart.style.left = Math.random() * 90 + "vw";\
\
  heart.onclick = () => \{\
    score++;\
    document.getElementById("score").textContent = score;\
    heart.remove();\
\
    if (score === 5) \{\
      alert("Happy 18th \uc0\u10084 \u65039  You mean the world to me!");\
    \}\
  \};\
\
  document.body.appendChild(heart);\
\
  setTimeout(() => \{\
    heart.remove();\
  \}, 5000);\
\}\
\
setInterval(createHeart, 800);\
}