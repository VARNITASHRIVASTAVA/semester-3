const EventEmitter=require("events");
const st=new EventEmitter();
st.on('login',(name)=>{
    console.log(`${name} logged in successfully`);});
st.on('assignment',()=>{
    console.log("Assignment submit");});
st.on('logout',(name)=>{
    console.log(`${name} logged out`);});
st.on('exit',()=>{
    console.log("Exiting application");});
st.emit('login','Varnita');
st.emit('assignment');
st.emit('logout','Varnita');
st.emit('exit');
