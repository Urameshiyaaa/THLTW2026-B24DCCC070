import React, { useState, useRef, useEffect } from 'react';
import { Button, InputNumber } from 'antd';
import { TrangThai } from '@/services/Game/typings';



interface FormDoanSo {
  xuLyDoan: (so: number) => void;
  trangThaiGame: TrangThai;
}

const FormDoanSo: React.FC<FormDoanSo> = ({xuLyDoan, trangThaiGame}) => {
  const [giaTriNhap, setGiaTriNhap] = useState<number | null>(null);
  const oNhapRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (trangThaiGame === 'DANG_CHOI') {
      oNhapRef.current?.focus();
    }
  }, [trangThaiGame, giaTriNhap]);

  const guiDuDoan = () => {
    if (giaTriNhap !== null && giaTriNhap >= 1 && giaTriNhap <= 100) {
      xuLyDoan(giaTriNhap);
      setGiaTriNhap(null);
    }
  };

  return (
    <div style={{display: 'flex', gap: '8px', margin: '16px 0'}}>
      <InputNumber
        ref={oNhapRef}
        min={1}
        max={100}
        value={giaTriNhap}
        onChange={(value) => setGiaTriNhap(value)}
        disabled={trangThaiGame !== 'DANG_CHOI'}
        placeholder="Nhập số từ 1 - 100"
        style={{flex: 1}}
        onPressEnter={guiDuDoan}
        size="large"
      />
      <Button
        type="primary"
        size="large"
        onClick={guiDuDoan}
        disabled={trangThaiGame !== 'DANG_CHOI' || giaTriNhap === null}
      >
        Đoán
      </Button>
    </div>
  );
};

export default FormDoanSo;