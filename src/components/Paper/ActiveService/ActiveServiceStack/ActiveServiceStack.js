import React, {Component} from 'react';
import './ActiveServiceStack.css';
import {connect} from 'react-redux';
import {withRouter} from 'react-router-dom';
import numeral from "numeral";

// ... meta 데이터 생략 (기존과 동일)

class ActiveServiceStack extends Component {
    getClassName = (key, elap) => {
        if( key !== 'elapsed') return '';
        // 응답 속도별 클래스 부여 기준 완화
        if( elap <= 1000 ) return 'short';
        if( elap > 1000 && elap <= 3000 ) return 'medium';
        return 'long';
    };

    render() {
        const {map} = this.props.stack;
        return (
            <div className={"stack-content"}>
                {/* 기존 렌더링 로직 유지 */}
                <div className={"stack-frame"}>
                    {meta.map((m, j) => (
                        <div key={j}>
                            <span className="label">{m.name}</span>
                            <span className={"data " + this.getClassName(m.key, map[m.key])}>
                                {m.type === "ms" && `${numeral(+map[m.key]).format(this.props.config.numberFormat)} ms`}
                                {m.type !== "ms" && map[m.key]}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        );
    }
}

let mapStateToProps = (state) => ({ config: state.config });
export default withRouter(connect(mapStateToProps, undefined)(ActiveServiceStack));