import React from 'react';

const ActiveSpeedBar = ({ counts }) => {
    // Optional Chaining(?.)을 제거하고 호환성 높은 코드로 수정
    const normalVal = (counts && counts.normal) || 0;
    const warningVal = (counts && counts.warning) || 0;
    const fatalVal = (counts && counts.fatal) || 0;
    const max = Math.max(normalVal, warningVal, fatalVal, 1); 
    
    return (
        <div className="speed-bar-wrapper">
            <div className="bar-area">
                <div className="speed-bar normal" style={{height: (normalVal / max * 100) + '%', minHeight: normalVal > 0 ? '5px' : '0'}}>
                    <span className="count">{normalVal}</span>
                </div>
                <div className="speed-bar warning" style={{height: (warningVal / max * 100) + '%', minHeight: warningVal > 0 ? '5px' : '0'}}>
                    <span className="count">{warningVal}</span>
                </div>
                <div className="speed-bar fatal" style={{height: (fatalVal / max * 100) + '%', minHeight: fatalVal > 0 ? '5px' : '0'}}>
                    <span className="count">{fatalVal}</span>
                </div>
            </div>
            <div className="speed-labels">
                <span>0-3s</span>
                <span>3-8s</span>
                <span>8s+</span>
            </div>
        </div>
    );
};

export default ActiveSpeedBar;
