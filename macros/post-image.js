// Modern Foundry makes it easier to put image
// links in chat messages, so this macro is less
// useful nowadays. But perhaps this macro is a
// tiny bit easier than the Foundry default, so
// I keep it here.

// Getting an image's URL is usually as easy as
// right-clicking it in your browser and selecting
// "Copy Image Link" (or similar). It's not always
// that easy, some sites obfuscate the link on purpose.

// You don't need to make any changes to the code below.

function isValidHttpUrl(string) {
    try {
        const url = new URL(string);
        return url.protocol === "http:" || url.protocol === "https:";
    } catch (error) {
        return false;
    }
}
let showPost = (url) => {
    let message = ` 
        <a href="${url}"><img src="${url}"/></a>
        `;
    let chatData = {
        user: game.user.id,
        content: message,
        speaker: ChatMessage.getSpeaker(),
        emote: false
    }
    ChatMessage.create(chatData, {});
}
if (window.d16PostImageDialog && window.d16PostImageDialog.rendered) {
    window.d16PostImageDialog.bringToTop();
    return;
}
let proceedWithPost = false;
window.d16PostImageDialog = new Dialog({
    title: "Share an Image",
    content: `
        <form>
            <div class="form-group">
                <label>Image URL</label>
                <input id="image-url" name="image-url" type="url" required="required" autofocus/>
            </div>            
        </form>
        `,
    buttons: {
        public: {
            icon: '<i class="fas fa-image"></i>',
            label: "Post to Chat",
            callback: () => { proceedWithPost = true; }
        },
        cancel: {
            icon: '<i class="fas fa-ban"></i>',
            label: "Cancel",
            callback: () => { }
        }
    },
    default: 'public',
    close: html => {
        if(proceedWithPost) {
            let url = html.find('[name="image-url"]')[0].value || '';
            if(isValidHttpUrl(url)) {
                showPost(url);
            }
            else {
                ui.notifications.info("That does not appear to be a valid URL.");
            }       
        }
    }
}).render(true);