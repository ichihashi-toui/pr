import React from 'react';

export const RightPanel = ({ category }) => {
    const details = {
        general: '色付きのキューブをタップしてください。',
        skills: 'Illustrator / Photoshop / After Effects / Lightroom / Figma / Blender / HTML / CSS / JavaScript / React / Sass',
        career: 'CG14B182-02\n進級制作展(HAL EVENT WEEK) 銀賞 受賞',
        projects: '・EQD エフェクターWebサイト\n・名古屋市消防局ポスター\n・PhotoZine制作',
        hobbies: '・Band (Bass / Epiphone Thunderbird)\n・Photography (Nikon D5300)'
    };

    return (
        <div className="side-panel right">
            <div className="content-box">
                <div className="info-text">
                    {details[category]}
                </div>
            </div>
        </div>
    );
};