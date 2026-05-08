import chefLogo from "./src/assets/chef.png"

export default function Header(){
    return (
        <header>
            <img src={chefLogo}/>
            <h1>Chef React</h1>
        </header>
    )
}