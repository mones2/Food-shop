export default function Button ({children,textOnly,className}){
    let cssClasess = textOnly? 'text-button' : 'button';
    cssClasess +=' ' + className;
    return(
        <button className={className}>{children}</button>
    );
}