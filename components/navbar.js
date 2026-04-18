import Link from "next/link";

export default function Navbar(){
    return(
        <>
        <nav className="text-center space-x-10 text-5xl">
            <Link href="/">Countries All over the World</Link>
            <Link className="ml-4 p-4" href="/about">About</Link>
            <Link href="/contact">Contact</Link>
        </nav>
        </>
    );
}