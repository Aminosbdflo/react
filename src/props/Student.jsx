import PropTypes, { string } from 'prop-types' 
export default function Student(props){
    return(
        <div className="bg-slate-500 border-2 w-100 border-zinc-700 mb-10">
            <p>name : {props.name}</p>
            <p>age : {props.age}</p>
            <p>Student : {props.iSstudent ? "Yes" : "No"}</p>
        </div>
    )    
}
Student.propTypes = {
    name : PropTypes.string,
    age : PropTypes.number,
    iSstudent : PropTypes.bool,
}
Student.defaultProps = {
    name : "Guest",
    age : 0,
    iSstudent : true,
}