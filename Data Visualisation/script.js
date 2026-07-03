// BAR CHART

new Chart(document.getElementById("barChart"),{

type:"bar",

data:{
labels:["Jan","Feb","Mar","Apr","May","Jun"],

datasets:[{
label:"Sales",
data:[12,19,8,15,25,18],
backgroundColor:[
"#3b82f6",
"#60a5fa",
"#2563eb",
"#38bdf8",
"#0ea5e9",
"#0284c7"
]
}]
},

options:{
responsive:true,
plugins:{
legend:{
labels:{color:"white"}
}
},
scales:{
x:{
ticks:{color:"white"}
},
y:{
ticks:{color:"white"}
}
}
}

});



// PIE CHART

new Chart(document.getElementById("pieChart"),{

type:"pie",

data:{

labels:["Products","Services","Ads","Other"],

datasets:[{

data:[40,30,20,10],

backgroundColor:[
"#3b82f6",
"#10b981",
"#f59e0b",
"#ef4444"
]

}]

},

options:{

responsive:true,

plugins:{
legend:{
labels:{
color:"white"
}
}
}

}

});




// LINE CHART

new Chart(document.getElementById("lineChart"),{

type:"line",

data:{

labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],

datasets:[{

label:"Visitors",

data:[250,300,450,500,600,700,850],

fill:true,

backgroundColor:"rgba(59,130,246,0.2)",

borderColor:"#3b82f6",

borderWidth:3,

tension:.4

}]

},

options:{

responsive:true,

plugins:{
legend:{
labels:{color:"white"}
}
},

scales:{

x:{
ticks:{color:"white"}
},

y:{
ticks:{color:"white"}
}

}

}

});