import {ComponentProps, ReactNode} from "react";

const FlexCol = ({children, ...rest}: { children: ReactNode } & ComponentProps<"div">) => {
    return (
        <div {...rest} className={("flex flex-col " + (rest.className ?? "")).trim()}>
            {children}
        </div>
    );
};

export default FlexCol;