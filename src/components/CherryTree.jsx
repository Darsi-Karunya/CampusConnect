// A cherry blossom tree that grows from the bottom-left corner.
// The animation is written in index.css (look for @keyframes grow, bloom and fall)

// each branch is an SVG path, "delay" decides when it starts growing
let branches=[
    {d:"M70 500 C 70 430, 90 380, 110 320 C 125 275, 120 240, 140 200",width:14,delay:0},
    {d:"M100 350 C 80 320, 60 300, 40 250",width:7,delay:1},
    {d:"M115 310 C 160 290, 200 280, 250 230",width:8,delay:1.1},
    {d:"M130 250 C 160 220, 170 180, 150 130",width:6,delay:1.3},
    {d:"M140 205 C 190 180, 230 150, 290 140",width:6,delay:1.5},
    {d:"M181 281 C 230 300, 290 280, 340 300",width:5,delay:1.6},
    {d:"M250 230 C 280 210, 300 190, 320 170",width:4,delay:2},
    {d:"M150 130 C 140 100, 150 80, 170 60",width:4,delay:2.1},
    {d:"M290 140 C 320 120, 340 110, 370 100",width:4,delay:2.2}
]

// x and y are the flower positions, size is the flower size
let flowers=[
    {x:40,y:250,size:12},{x:52,y:225,size:10},{x:30,y:272,size:9},{x:70,y:300,size:10},{x:60,y:272,size:11},
    {x:250,y:230,size:13},{x:270,y:214,size:10},{x:290,y:200,size:11},{x:320,y:170,size:12},{x:335,y:153,size:9},{x:300,y:226,size:10},{x:238,y:252,size:9},
    {x:150,y:130,size:12},{x:165,y:100,size:10},{x:170,y:62,size:12},{x:138,y:106,size:9},{x:186,y:84,size:10},{x:128,y:152,size:9},
    {x:290,y:140,size:12},{x:320,y:120,size:10},{x:350,y:108,size:11},{x:372,y:100,size:12},{x:304,y:156,size:9},{x:336,y:132,size:9},
    {x:340,y:300,size:12},{x:310,y:294,size:10},{x:280,y:284,size:9},{x:362,y:310,size:10},
    {x:200,y:200,size:10},{x:120,y:215,size:10},{x:104,y:272,size:9},{x:176,y:250,size:10}
]

// five petals are placed around the center of every flower
let petals=[[0,-1],[1,-0.3],[0.6,0.9],[-0.6,0.9],[-1,-0.3]]

function CherryTree(){
    return(
        <div className="tree-bg">
            <svg viewBox="0 0 400 500">
                {
                    branches.map((b,i)=>(
                        <path key={i} className="branch" d={b.d} pathLength="1" strokeWidth={b.width} style={{animationDelay:b.delay+"s"}}/>
                    ))
                }
                {
                    flowers.map((f,i)=>{
                        // every third flower is rose red, others are baby pink
                        let color = i%3===0 ? "#D6245B" : "#F8BBD0"
                        return(
                            <g key={i} className="flower" style={{animationDelay:(2.4+i*0.1)+"s"}}>
                                {petals.map((p,j)=>(
                                    <circle key={j} cx={f.x+p[0]*f.size*0.55} cy={f.y+p[1]*f.size*0.55} r={f.size*0.5} fill={color}/>
                                ))}
                                <circle cx={f.x} cy={f.y} r={f.size*0.22} fill="#FFC107"/>
                            </g>
                        )
                    })
                }
                {/* petals falling down slowly */}
                {
                    [0,1,2,3,4,5].map((n)=>(
                        <ellipse key={n} className="petal" cx={120+n*45} cy={70+n*15} rx="5" ry="3" fill={n%2===0 ? "#F8BBD0" : "#D6245B"} style={{animationDelay:(6+n*1.7)+"s"}}/>
                    ))
                }
            </svg>
        </div>
    )
}

export default CherryTree;
