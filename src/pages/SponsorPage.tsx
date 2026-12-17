import { PageLayout } from '../components/PageLayout';

export function SponsorPage() {
  return (
    <PageLayout backgroundImage="bmbg.png">
      <div className="container mx-auto px-4 py-8">
        {/* Sponsor Header */}
        <div className="max-w-[670px] mx-auto mt-[15px] mb-[24px] text-center bg-[#888] rounded-[16px] py-[18px] px-[20px] text-white">
          <h1 className="text-white mt-0 mb-4 text-2xl font-bold">前沿楼实验室</h1>
          <p className="text-white mb-2">前沿楼实验室社团菜单筹备中！</p>
          <p className="text-white">你可以通过以下方式支持我：</p>
        </div>
        <div className="max-w-[800px] mx-auto mt-[15px] mb-[24px] bg-[#888] rounded-[16px] py-[18px] px-[20px] text-white">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <img
              src="/assets/images/misc/nanfengyebao-cover.png"
              alt="南风野报封面"
              className="w-[200px] max-w-full rounded-[10px] shadow-[0_2px_8px_#555]"
            />
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-white mt-0 mb-3 text-2xl font-bold">南风野报</h1>
              <p className="text-white mb-2">初刊物。收录近 20 篇博客，印成纸质书。</p>
              <p className="text-white mb-2">封面沿用博客首页报纸版式：米色纸、红色宋体报名、双线分隔、两栏目录。</p>
              <p className="text-white">p数未定 · 彩色封面 · 35 ¥</p>
            </div>
          </div>
        </div>

                <div className="max-w-[800px] mx-auto mt-[15px] mb-[24px] bg-[#888] rounded-[16px] py-[18px] px-[20px] text-white">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <img
              src="/assets/images/misc/zlylab-cover.png"
              alt="朱莉与实验室封面"
              className="w-[200px] max-w-full rounded-[10px] shadow-[0_2px_8px_#555]"
            />
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-white mt-0 mb-3 text-2xl font-bold">朱莉与实验室</h1>
              <p className="text-white mb-2">第二个新刊。比较薄，预定12p。</p>
              <p className="text-white mb-2">是自己的实验生活拍摄下来，加上蜡笔动画的朱莉在，与我度过北理良乡的一日吧～</p>
              <p className="text-white">26p · 全彩 · 22 ¥</p>
            </div>
          </div>
        </div>

                        <div className="max-w-[400px] mx-auto mt-[15px] mb-[24px] bg-[#888] rounded-[16px] py-[18px] px-[20px] text-white">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <img
              src="/assets/images/misc/dijiaoguajian.png"
              alt="南风野朱莉 滴胶挂件"
              className="w-[200px] max-w-full rounded-[10px] shadow-[0_2px_8px_#555]"
            />
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-white mt-0 mb-3 text-2xl font-bold">南风野朱莉 滴胶挂件</h1>
          <p className="text-white">15 ¥</p>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="flex justify-between items-center max-w-[800px] mx-auto my-[30px] mb-[20px] px-4 md:px-0">
          <div className="flex flex-col items-center w-[48%]">
            <img
              src="/assets/images/misc/alipay.png"
              alt="支付宝"
              className="w-full max-w-[480px] rounded-[10px] shadow-[0_2px_8px_#ccc] mb-2"
            />
            <span className="text-2xl text-[#6ea8ff] drop-shadow-[0_0_2px_#888]">
              支付宝
            </span>
          </div>

          <div className="flex flex-col items-center w-[48%]">
            <img
              src="/assets/images/misc/wechat.png"
              alt="微信"
              className="w-full max-w-[480px] rounded-[10px] shadow-[0_2px_8px_#ccc] mb-2"
            />
            <span className="text-2xl text-[#7eff87] drop-shadow-[0_0_2px_#888]">
              微信
            </span>
          </div>
        </div>

        {/* Other Payment Methods */}
        <div className="max-w-[420px] mx-auto text-center bg-[#888] rounded-[16px] py-[10px] px-[20px] text-white my-[15px] mb-[24px]">
          <h3 className="text-white text-lg mb-2 font-bold">其他支付方式</h3>
          <a
            href="https://www.paypal.me/BhCtls"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:underline"
          >
            PayPal
          </a>
        </div>
      </div>
    </PageLayout>
  );
}
