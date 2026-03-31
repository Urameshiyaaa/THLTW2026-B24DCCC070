import { Layout, Tabs } from 'antd';
import { AppProvider } from '@/pages/context/AppContext';
import { CauHinhBieuMau } from '@/pages/QuanLySoVanBang/CauHinhBieuMau';
import { QuanLyVanBang } from '@/pages/QuanLySoVanBang/QuanLyVanBang';
import { TraCuuVanBang } from '@/pages/QuanLySoVanBang/TraCuuVanBang';
import { QuanLyQuyetDinh } from './QuanLyQuyetDinh';
import { QuanLySoVanBang } from './QuanLySoVanBang';


const { Content } = Layout;
const App = () =>{
  return (
    <AppProvider>

        <Layout style={{ minHeight: '100vh' }}>
            <Content style={{ padding: '20px 50px' }}>
                <Tabs defaultActiveKey="1">
                    <Tabs.TabPane tab="Cổng Tra Cứu" key="1">
                        <TraCuuVanBang />
                    </Tabs.TabPane>
                    <Tabs.TabPane tab="Danh Sách Văn Bằng" key="2">
                        <QuanLyVanBang />
                    </Tabs.TabPane>
                    <Tabs.TabPane tab="Cấu Hình Biểu Mẫu" key="3">
                        <CauHinhBieuMau />
                    </Tabs.TabPane>
                    <Tabs.TabPane tab="Quyết Định Tốt Nghiệp" key="4">
                        <QuanLyQuyetDinh/>
                    </Tabs.TabPane>
                    <Tabs.TabPane tab="Sổ Văn Bằng" key="5">
                        <QuanLySoVanBang/>
                    </Tabs.TabPane>
                </Tabs>
            </Content>
        </Layout>

    </AppProvider>
  );
}

export default App;