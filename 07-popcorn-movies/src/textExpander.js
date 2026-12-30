import { useState } from "react"

export default function TextExpanderv1(){
    return (
        <div>
            <TextExpander>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets.
            </TextExpander>
            <TextExpander
                collapseNumWords={20}
                expandButtonText="Show Text" 
                collapseButtonText="collapse Less"
                buttonColor="#ff6622"
            >
                It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).
            </TextExpander>
            <TextExpander expanded={true} className="box">
                Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.
            </TextExpander>
        </div>
    )
}

function TextExpander({
    collapseNumWords= 10,
    expandButtonText= "Show More",
    collapseButtonText= "Show Less",
    buttonColor = "#1f09cd",
    expanded=false,
    className,
    children    
}){
    const [isExpanded, setIsExpanded] = useState(expanded);
    const displayText = isExpanded ? children : children.split(" ").slice(0,collapseNumWords).join(" ") + " ...";
    const buttonStyle = {
        background:'none',
        border:'none',
        font:'inherit',
        cursor:'pointer',
        marginLeft:'6px',
        color:buttonColor,
    }
    return (
        <div className={className}>
            <span>{displayText}</span>
            <button style={buttonStyle} onClick={() => setIsExpanded((exp) => !exp)}>{isExpanded ? expandButtonText : collapseButtonText}</button>
        </div>
    )
}