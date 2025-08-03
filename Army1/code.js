//create element through JS

//const { createElement } = require("react")

//style={fontSize:"30px",backgroundColor:"blue",color:"white"}
const react={
    createElement: function (tag,style,children) {
        const element=document.createElement(tag)
       // element.style.fontSize="30px"

        if(typeof children=== 'object'){
            for(let val of children){
                element.append(val)
            }
        }
        else{
        element.innerText=children
        }
        for(let key in style){
            element.style[key]=style[key];
        }
        
        return element
    }
}

const header1=react.createElement( 'h1',{fontSize:"30px",backgroundColor:"blue",color:"white"},"hela" )

const header2=react.createElement( 'h2',{fontSize:"30px",backgroundColor:"blue",color:"black"},"taatta" )


const ReactDOM={
    render:function(element,root){
        root.append(element);
    }
}
ReactDOM.render(header1,document.getElementById('root'))
ReactDOM.render(header2,document.getElementById('root'))

/*****creating UL */
const li1=react.createElement('li',{},"HTML")
const li2=react.createElement('li',{},"CSS")
const li3=react.createElement('li',{},"JS")
const UL=react.createElement('ul',{fontSize:"30px",backgroundColor:"blue",color:"black"},[li1,li2])
const li=react.createElement('li',{fontSize:"30px",backgroundColor:"blue",color:"black"},"swaad")
ReactDOM.render(UL,document.getElementById('root'))
ReactDOM.render(li,document.getElementById('root'))
//ReactDOM.render(header2,document.getElementById('root'))
//ReactDOM.render(header1,document.getElementById('root'))


// const header1=document.createElement('h1')
// header1.innerText="hello baby"
// header1.style.backgroundColor="blue"
// header1.style.fontSize="30px"
// header1.style.color="pink"



// const header2=document.createElement('h1')
// header2.innerText="kesi ho"
// header2.style.backgroundColor="black"
// header2.style.fontSize="30px"
// header2.style.color="pink"





//  const root=document.getElementById('root');
//  root.append(header1);
//  root.append(header2)
