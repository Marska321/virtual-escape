import { showTextPopup } from '../ui/popup';

export const puzzle3 = {
    handleSafeClick: () => {
        showTextPopup("A heavy iron safe with a combination lock. (0, 74, 139)");
    },
    handleDeskClick: () => {
        showTextPopup("A dusty writing desk. There are letters and a map left here.");
    },
    handleGlobeClick: () => {
        showTextPopup("Ashworth's globe. A few locations are marked in faded ink.");
    }
};
