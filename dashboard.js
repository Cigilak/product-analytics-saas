new Chart(

workflow,

{

type:'bar',

data:{

labels:[

'Login',

'Feature A',

'Feature B',

'Feature C'

],

datasets:[{

label:'Users',

data:[85,63,41,18],

backgroundColor:'#3b82f6'

}]

}

}

)

new Chart(

dropoff,

{

type:'line',

data:{

labels:[

'Login',

'Feature A',

'Feature B',

'Feature C'

],

datasets:[{

label:'Drop-off %',

data:[0,32,32,34],

borderColor:'#ef4444',

fill:false,

tension:.4

}]

}

}

)