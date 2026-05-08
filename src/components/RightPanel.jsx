import React from 'react';

export const RightPanel = ({ category }) => {
    const details = {
        general: '3D空間の各ビルをクリックして詳細を確認してください。',
        skills: 'React\nThree.js\nBlender\nAdobe CC',
        career: 'HAL名古屋 デザイン学科\nWebデザイン業界へキャリアチェンジ\n株式会社IT Advisor インターン経験',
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