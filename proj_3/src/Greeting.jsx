function Greeting(props){
    console.log(props);
    let {name}=props;
    
    return(
        <>
        <h1>Good Morning{name}</h1>
        {props.course && <h2>you are in a course {props.course}</h2>}
        </>
    );
}
export default Greeting;