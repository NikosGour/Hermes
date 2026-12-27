import {ComponentProps, ReactNode} from "react";

const Flex = ({children, ...rest}: { children: ReactNode } & ComponentProps<"div">) => {
    return (
        <div {...rest} className={("flex " + (rest.className ?? "")).trim()}>
            {children}
        </div>
    );
};

export default Flex;