export const controls = {
    create<K extends keyof HTMLElementTagNameMap>(parent: HTMLElement, name: K, className?: string, text?: string): HTMLElementTagNameMap[K] {
        const element = document.createElement(name);
        if (className) element.className = className;
        if (text) element.textContent = text;
        parent.appendChild(element);
        return element;
    },

    createDiv(parent: HTMLElement, className?: string): HTMLDivElement {
        return this.create(parent, "div", className);
    },

    createButton(parent: HTMLElement, text: string, action: () => void, value?: string, className = "btn btn-primary my-1 me-2"): HTMLButtonElement {
        const button = this.create(parent, "button", className, text);
        button.type = "button";
        button.title = text;
        if (value) button.value = value;
        button.addEventListener("click", action);
        return button;
    },

    createImg(parent: HTMLElement, className: string | undefined, width: number, height: number, src: string, title: string): HTMLImageElement {
        const image = this.create(parent, "img", className);
        image.width = width;
        image.height = height;
        image.src = src;
        image.title = title;
        image.alt = title;
        image.draggable = false;
        return image;
    },

    createInputField(parent: HTMLElement, title: string, action: () => void, className: string, size: number, maxLength: number): HTMLInputElement {
        const input = this.create(parent, "input", className);
        input.type = "text";
        input.title = title;
        input.setAttribute("aria-label", title);
        input.size = size;
        input.maxLength = maxLength;
        input.addEventListener("keyup", event => {
            if (event.key === "Enter") {
                event.preventDefault();
                action();
            }
        });
        return input;
    },

    removeAllChildren(parent: HTMLElement): void {
        parent.replaceChildren();
    },
};
