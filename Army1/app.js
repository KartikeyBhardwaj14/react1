const element=React.createElement("h1",{id:"first",className:"kb",style:{backgroundColor:"blue",color:"pink"}},"ram ram")
const element2=React.createElement("h2",{id:"first",className:"kb",style:{backgroundColor:"blue",color:"pink"}},"jai shri ram")
//ReactDOM.render(element,document.getElementById('root'))//not good practice isse hata diya tha react se
const div1=React.createElement('div',{},[element,element2])
const Reactroot=ReactDOM.createRoot(document.getElementById('root'))

//const root=ReactDOM.createRoot(document.getElementById('root'))
Reactroot.render(div1);



