
import "../../App.css"
export default function Form() {
    
    const handleSubmit =(event)=>{
       event.preventDefault();
       console.log(event.target.name.value);
       console.log(event.target.email.value);

    }
    return <>
     <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Enter your name"/><br></br>
        <input type="email"name="email" placeholder="Enetr your email"/><br></br>
        <button className="bg-color">Submit</button>
     </form>

    </>
}