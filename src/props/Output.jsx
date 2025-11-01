import Student from "./Student";

export default function Output(){
    return(
        <>
            <Student name="amine" age={20} iSstudent={true}/>
            <Student name="younes" age={23} iSstudent={true}/>
            <Student/>
        </>
    )
}