import React from 'react';

export const LeftPanel = ({ category }) => {
    const content = {
        general: { title: 'Toui Ichihashi', text: 'Web Designer / Front-end Engineer' },
        skills: { title: 'Skills', text: 'Webデザインとフロントエンドの実装スキルです。' },
        career: { title: 'Career', text: 'これまでの経歴とキャリアパスです。' },
        projects: { title: 'Projects', text: 'WebサイトやZINEなどの制作物です。' },
        hobbies: { title: 'Hobbies', text: '音楽活動や写真についての記録です。' }
    };

    const current = content[category] || content.general;

    return (
        <div className="side-panel left">
            <div className="content-box">
                <h1>{current.title}</h1>
                <p>{current.text}</p>
            </div>
        </div>
    );
};