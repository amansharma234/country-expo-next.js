import Link from "next/link";

export default function Contact(){
    return(
        <>
        <h1>
           You can contact me....
        </h1>
        
        <ul>
            <li><p>Mail me at: <Link href="mailto:amandeveloper234@gmail.com">amandeveloper234@gmail.com</Link></p></li>
            <li><p>My Github:<Link href="https://github.com/amansharma234">amansharma234</Link></p></li>
            <li><p>My LinkedIn:<Link href="https://www.linkedin.com/in/amansharma234/">amansharma234</Link></p></li>
        </ul>
        </>
    )
}