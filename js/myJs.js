const _0x218c82 = _0x3420;
function _0x3420(_0x53e487, _0x5d847d) {
    const _0x4064f8 = _0x4064();
    return _0x3420 = function(_0x342004, _0x58d13a) {
        _0x342004 = _0x342004 - 0x74;
        let _0x4f6f74 = _0x4064f8[_0x342004];
        return _0x4f6f74;
    }
    ,
    _0x3420(_0x53e487, _0x5d847d);
}
(function(_0x489d6c, _0x4e498f) {
    const _0x354118 = _0x3420
      , _0x2c1e6a = _0x489d6c();
    while (!![]) {
        try {
            const _0x867990 = -parseInt(_0x354118(0x83)) / 0x1 + -parseInt(_0x354118(0x92)) / 0x2 + parseInt(_0x354118(0x87)) / 0x3 + parseInt(_0x354118(0x88)) / 0x4 * (parseInt(_0x354118(0x85)) / 0x5) + parseInt(_0x354118(0x82)) / 0x6 + -parseInt(_0x354118(0x91)) / 0x7 + parseInt(_0x354118(0x8c)) / 0x8;
            if (_0x867990 === _0x4e498f)
                break;
            else
                _0x2c1e6a['push'](_0x2c1e6a['shift']());
        } catch (_0xbd73cd) {
            _0x2c1e6a['push'](_0x2c1e6a['shift']());
        }
    }
}(_0x4064, 0x5a700));
function _0x4064() {
    const _0x58105a = ['\x20&&\x20vViewPos.z\x20<\x20-', 'NormalBlending', 'gl_FragColor\x20=\x20vec4(\x20outgoingLight,\x20diffuseColor.a\x20*\x20vAlpha\x20);', '\x0a\x20\x20if\x20(vViewPos.z\x20<\x20-', '1223824VgPbpg', '1094442vCrawR', 'fragmentShader', 'uniform\x20float\x20size;', '\x20\x20vAlpha\x20=\x20alpha;\x0a', 'varying\x20float\x20vAlpha;\x0avoid\x20main(){', 'toFixed', '\x0avarying\x20vec3\x20vViewPos;', 'vertexShader', 'void\x20main()\x20{', 'varying\x20vec3\x20vViewPos;\x0avoid\x20main(){', '\x20*\x20(-vViewPos.z))\x20discard;', '#include\x20<project_vertex>\x0a', '#include\x20<project_vertex>', '\x0aattribute\x20float\x20alpha;\x0avarying\x20float\x20vAlpha;', ')\x20discard;', 'replace', 'gl_FragColor\x20=\x20vec4(\x20outgoingLight,\x20diffuseColor.a\x20);', '98874PqUYuk', '137511wRKTXI', 'PointsMaterial', '5ahaGOS', 'attribute\x20float\x20size;', '128169GFZecn', '1422224BwFuCm', 'void\x20main(){', 'onBeforeCompile', '\x0a\x20\x20', '6521904MoJlHG'];
    _0x4064 = function() {
        return _0x58105a;
    }
    ;
    return _0x4064();
}
import*as _0x34860f from 'three';
export function makeMat({map: _0x97cfed=null, color: _0x281efa=0xffffff, transparent: _0x313736=!0x0, vertexColors: _0x275e2d=!0x0, sizeAttenuation: _0x18a10e=!0x0, alphaSupport: _0x49c68a=!0x1, clipBandWidth: _0x8a6fed=0x0, vClipSlope: _0x1a0e27=0x0, clipFrontZ: _0x6e5790=0.1, blending: _0x1e12c7=_0x34860f[_0x218c82(0x8e)], opacity: _0x54ec9b=0x1, depthWrite: _0x8db535=!0x0}={}) {
    const _0x5d4181 = _0x218c82
      , _0x5e0c55 = new _0x34860f[(_0x5d4181(0x84))]({
        'map': _0x97cfed,
        'color': _0x281efa,
        'transparent': _0x313736,
        'vertexColors': _0x275e2d,
        'sizeAttenuation': _0x18a10e,
        'blending': _0x1e12c7,
        'opacity': _0x54ec9b,
        'depthWrite': _0x8db535
    });
    return _0x5e0c55[_0x5d4181(0x8a)] = _0x4a7bdd => {
        const _0x523673 = _0x5d4181;
        _0x4a7bdd[_0x523673(0x78)] = _0x4a7bdd['vertexShader']['replace'](_0x523673(0x94), _0x523673(0x86) + (_0x49c68a ? _0x523673(0x7e) : '') + (_0x8a6fed > 0x0 || _0x1a0e27 > 0x0 ? _0x523673(0x77) : ''));
        let _0x2f5d67 = '';
        if ((_0x8a6fed > 0x0 || _0x1a0e27 > 0x0) && (_0x2f5d67 += '\x20\x20vViewPos\x20=\x20mvPosition.xyz;\x0a'),
        _0x49c68a && (_0x2f5d67 += _0x523673(0x74)),
        _0x2f5d67 && (_0x4a7bdd['vertexShader'] = _0x4a7bdd[_0x523673(0x78)][_0x523673(0x80)](_0x523673(0x7d), _0x523673(0x7c) + _0x2f5d67)),
        _0x49c68a && (_0x4a7bdd[_0x523673(0x93)] = _0x4a7bdd['fragmentShader']['replace'](_0x523673(0x79), _0x523673(0x75))[_0x523673(0x80)]('gl_FragColor\x20=\x20vec4(\x20outgoingLight,\x20diffuseColor.a\x20);', _0x523673(0x8f))),
        _0x8a6fed > 0x0 || _0x1a0e27 > 0x0) {
            _0x4a7bdd[_0x523673(0x93)] = _0x4a7bdd['fragmentShader'][_0x523673(0x80)](_0x523673(0x89), _0x523673(0x7a));
            let _0x171708 = '';
            _0x8a6fed > 0x0 && (_0x171708 += 'if\x20(abs(vViewPos.x)\x20<\x20' + _0x8a6fed[_0x523673(0x76)](0x3) + _0x523673(0x8d) + _0x6e5790[_0x523673(0x76)](0x3) + _0x523673(0x7f)),
            _0x1a0e27 > 0x0 && (_0x171708 += _0x523673(0x90) + _0x6e5790['toFixed'](0x3) + '\x20&&\x20abs(vViewPos.x)\x20<\x20' + _0x1a0e27[_0x523673(0x76)](0x3) + _0x523673(0x7b));
            const _0x3e32ac = _0x49c68a ? 'gl_FragColor\x20=\x20vec4(\x20outgoingLight,\x20diffuseColor.a\x20*\x20vAlpha\x20);' : _0x523673(0x81);
            _0x171708 && (_0x4a7bdd[_0x523673(0x93)] = _0x4a7bdd[_0x523673(0x93)][_0x523673(0x80)](_0x3e32ac, _0x171708 + _0x523673(0x8b) + _0x3e32ac));
        }
    }
    ,
    _0x5e0c55;
}
