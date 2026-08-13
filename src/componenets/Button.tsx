
export function Button({
    onClick,
    children,
}: {
   onClick: () => void ;
   children : React.ReactNode ;
}){

    return(
        <button 
        onClick={onClick}
        className="transition ease-in flex items-center justify-center h-8 px-3.5 rounded-full shadow-md bg-green-500 hover:bg-green-700"
        >
         {children}
        </button>
    )
}