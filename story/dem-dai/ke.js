'use strict';
// GIỌNG KỂ của cuốn sách: phát am/ke/<mã>.mp3 (giọng đọc ghi từ Gemini), chữ hiện ở chân trang,
// nhạc nền tự hạ nhỏ khi giọng kể vang lên. Chữ: Gemini viết, Claude lọc, chờ anh Quang duyệt.
const KE_CHU = {
 "M0-01": "Mỗi năm, cứ đêm hai mươi tư tháng mười hai, khắp thế giới lại thắp đèn, dựng cây thông, treo tất… đón Giáng sinh. Nhưng tất cả những thứ ấy, từ đâu mà có? Đây là một cuốn sách cũ… kể lại từng đêm đông đã làm nên mùa Giáng sinh.",
 "M0-02": "Nhưng lạ lắm… bên trong vẫn còn những trang giấy để trắng, như đang chờ ai đó viết nốt câu chuyện của mình.",
 "M0-03": "Và sát lề giấy, trước khi cuốn sách này được mở ra… đã có ai đó viết sẵn vài dòng nhỏ bằng mực hồng.",
 "M0-04": "Ai đã đi qua những trang giấy này trước… và viết những dòng ấy cho ai? Ta cùng lật từ đêm dài nhất nhé.",
 "M1-01": "Rất lâu trước khi có tên gọi Giáng sinh… ở miền đất phương Bắc, có một đêm dài hơn mọi đêm trong năm. Đêm Đông chí.",
 "M1-02": "Người xưa gọi những ngày quanh đêm ấy là Yule. Khi mặt trời lặn xuống rất sớm… bóng tối trải dài tưởng như không dứt.",
 "M1-03": "Trên đỉnh đồi cao, chỉ còn lại một đống lửa nhỏ… từng cơn gió tuyết cứ ập tới, muốn thổi tắt đi.",
 "M1-04": "Gió lên rồi… phải che cho ngọn lửa thở qua cơn này đã.",
 "M1-05": "Lửa vẫn còn… nhưng một đêm dài như thế này, chỉ từng ấy than thì không trụ nổi tới sáng.",
 "M1-06": "Dưới gốc bạch dương trắng có lớp vỏ khô dễ bén… sau rặng thông có những cành rơi từ mùa thu.",
 "M1-07": "Lửa đã bén lại… Trên gò tuyết có một khúc gỗ thật to đã nằm sẵn trên xe trượt, như thể có ai vừa kéo lên giúp.",
 "M1-08": "Ở tít trên cao, một đốm đèn vừa khẽ nháy rồi khuất sau rặng tuyết… Hòn đá chèn bánh xe chỉ còn gài hờ.",
 "M1-09": "Khúc gỗ Yule đã bén lửa… Ngọn lửa bùng cao, nhuộm ấm cả một khoảng trời tuyết.",
 "M1-10": "Dưới làng đã thấy ánh sáng… Người ta cầm đuốc nối nhau lên đồi xin lửa, mang về thắp sáng từng bếp nhà.",
 "M1-11": "Cả làng thay nhau canh khúc gỗ ấy suốt đêm dài… Và rồi, đường chân trời ửng hồng. Mặt trời đã tìm được đường quay về.",
 "M1-12": "Nhiều trăm năm sau, khi những bếp lò lớn thưa dần… người ta làm ra một chiếc bánh mang dáng khúc gỗ năm xưa. Đó chính là chiếc bánh khúc cây… của mỗi mùa Giáng sinh.",
 "M2-01": "Hơn hai nghìn năm trước… rất xa về phía phương Đông, có những nhà thông thái dành cả đời để ngắm bầu trời đêm.",
 "M2-02": "Kinh Thánh, cuốn sách thiêng của người theo đạo Thiên Chúa, kể về một đêm… họ nhìn thấy một ngôi sao lạ chưa từng xuất hiện trên bất kỳ tấm bản đồ trời nào.",
 "M2-03": "Người ta thường kể có ba nhà thông thái… Họ xếp hành lý, lên lưng lạc đà, đi về phía ngôi sao ấy dẫn lối.",
 "M2-04": "Đêm sa mạc không nóng như ban ngày… Gió thổi khô và lạnh, cát bay ràn rạt qua từng bước chân.",
 "M2-05": "Con lạc đà đi cạnh có vẻ rất thích chiếc nơ nhỏ trên đầu… cứ cúi xuống ngửi mãi không thôi.",
 "M2-06": "Rồi một dải mây dày kéo tới… Ngôi sao biến mất. Cả biển cát trước mặt chỉ còn một màu tối.",
 "M2-07": "Nhưng nhìn kỹ trên mặt cát xem… Có một hàng dấu chân rất mới, như thể vừa có ai đi qua đây trước một bước.",
 "M2-08": "Dấu chân dẫn thẳng tới một giếng nước cũ giữa sa mạc… Mặt nước tĩnh lặng như một tấm gương nhỏ.",
 "M2-09": "Mây đã tan dần… Ánh sao kia không chỉ ở trên trời, mà đang sáng rõ ngay trong lòng giếng.",
 "M2-10": "Đoàn người lại lên đường… Đi qua biết bao đêm gió cát, cuối cùng ánh sao cũng chậm lại.",
 "M2-11": "Ngôi sao dừng hẳn trên một thị trấn nhỏ bé… nơi mọi mái nhà đều đang chìm trong giấc ngủ.",
 "M2-12": "Từ câu chuyện ấy… về sau người ta vẫn đặt một ngôi sao lên chỗ cao nhất của cây thông Giáng sinh. Để nhớ về một ánh sáng… từng dẫn đường qua cả sa mạc.",
 "M3-01": "Ngôi sao lạ dẫn tới một thị trấn nhỏ trên đồi đá, ở vùng đất mà ngày nay thuộc Palestine… tên là Bê-lem. Kinh Thánh kể, đêm ấy khắp phố đông nghịt người trở về quê cũ.",
 "M3-02": "Những người chăn cừu trên đồi khẽ lùa đàn đi xuống… Một chú cừu con cứ chạy sát gót, chẳng chịu quay về hàng.",
 "M3-03": "Trong thị trấn, đèn dầu sáng qua từng khe cửa… Nhưng gõ tới nhà trọ đầu tiên, bên trong đã kín chỗ từ lâu.",
 "M3-04": "Cánh cửa thứ hai, rồi thứ ba… Nhà nào cũng đã chật người, không còn sót lại một góc nhỏ nào.",
 "M3-05": "Đi tới tận cuối con dốc, chỉ còn một chuồng gia súc cũ… Vậy mà ở khung cửa gỗ, đã có sẵn một ngọn đèn treo tự bao giờ.",
 "M3-06": "Bên trong yên tĩnh lạ thường… Chiếc máng cỏ bằng gỗ đã được ai đó rải sẵn một lớp rơm khô còn thơm mùi nắng.",
 "M3-07": "Kinh Thánh kể, đêm ấy một em bé chào đời ngay trong gian chuồng này… tên em là Giê-su. Chiếc máng cỏ giản dị trở thành chiếc nôi đầu tiên. Người theo đạo tin rằng em bé ấy là Chúa xuống trần gian… nên ngày em ra đời được gọi là Giáng sinh, nghĩa là ngày Chúa sinh ra.",
 "M3-08": "Gió đêm ngoài đồi vẫn còn lạnh lắm… Phải kéo tấm vải che kín khe hở này lại.",
 "M3-09": "Đàn cừu khẽ bước vào, quây thành một vòng nhỏ quanh máng cỏ… Hơi thở của chúng làm cả gian chuồng ấm dần lên.",
 "M3-10": "Ngoài kia, bầu trời thị trấn đã yên ắng… Trong góc nhỏ chật chội nhất, một ánh sáng rất hiền vừa ở lại.",
 "M3-11": "Hơn một nghìn năm sau… năm một nghìn hai trăm hai mươi ba ở nước Ý, một thầy tu hiền lành tên Phanxicô đã dựng lại khung cảnh đêm ấy bằng rơm và gỗ.",
 "M3-12": "Từ đó, mỗi mùa đông về… người ta vẫn dựng một hang đá nhỏ trong nhà, để nhớ rằng sự ấm áp có thể bắt đầu từ nơi đơn sơ nhất.",
 "M4-01": "Thế kỷ thứ tư, ở thị trấn Myra ven biển… Đêm đông, gió muối thổi ướt những mái ngói cổ.",
 "M4-02": "Người ta kể rằng, ở thị trấn ấy có ông Nicholas, một vị giám mục, tức là người trông coi nhà thờ của cả vùng… Ông thường lặng lẽ đi trong đêm, để lại những món quà nhỏ cho những ngôi nhà thiếu thốn.",
 "M4-03": "Muốn quà rơi đúng chỗ mà không ai biết… phải chờ cho cả mái nhà chìm vào khoảng lặng.",
 "M4-04": "Ngôi nhà đầu tiên có một chú chó đang ngủ gật… Nhìn nhịp bụng nó phồng lên, rồi xẹp xuống thật đều.",
 "M4-05": "Ấy vậy mà chú chó vừa mở mắt đã chẳng sủa lấy một tiếng… chỉ khẽ vẫy đuôi, liếm một cái lên má rồi ngủ tiếp.",
 "M4-06": "Sang mái nhà thứ hai, bên trong vẫn còn ánh nến… Chờ một cơn gió biển thổi qua làm ngọn đèn lụi mờ.",
 "M4-07": "Chỉ cần một nhịp tối rất ngắn… món quà nhỏ đã nằm gọn bên trong.",
 "M4-08": "Tới ngôi nhà thứ ba, cánh cửa chớp lại cài chốt kín mít… Không có kẽ hở nào để thả quà.",
 "M4-09": "Phía mái ngói bên kia, một vệt đèn vừa lướt qua rất nhanh… Khi nhìn lại, chốt cửa đã mở tự lúc nào.",
 "M4-10": "Quả cam cuối cùng lăn nhẹ qua bậu cửa… rơi đúng vào chiếc tất đang hong khô bên bếp lửa.",
 "M4-11": "Sáng hôm sau, ba đứa trẻ tìm thấy những quả cam chín mọng trong tất… Ngoài tường nắng sớm, bóng chiếc mũ và túi quà thoáng hiện rồi tan vào mây.",
 "M4-12": "Người ta kể, tục treo tất đêm Giáng sinh bắt đầu từ những đêm lặng lẽ như thế… Và vị khách không để lại tên ấy, về sau được gọi là Ông Già Noel.",
 "M5-01": "Thế kỷ mười sáu, giữa một khu rừng mùa đông nước Đức… Tuyết phủ trắng xóa, hàng trăm tán cây đều đã trơ cành.",
 "M5-02": "Tương truyền, có một đêm, một thầy tu người Đức tên Martin Luther đi bộ qua khu rừng lạnh như thế… Ông chợt dừng lại khi nhìn thấy một điều kỳ lạ trên mặt tuyết.",
 "M5-03": "Cả khu rừng đều ngủ đông… Nhưng trên mặt tuyết trắng, những đốm sao nhỏ đang phản chiếu dẫn về một hướng.",
 "M5-04": "Giữa những thân cây xám khô, có một cây thông vẫn giữ nguyên màu xanh… Ngước lên, sao trời lấp lánh như đậu ngay trên từng nhánh lá.",
 "M5-05": "Bé ôm trọn cả tán thông lớn hơn cả người mình… đi lảo đảo vài bước, thế là cả mảng tuyết trên cành đổ ụp xuống đầu.",
 "M5-06": "Tương truyền ông Luther muốn vợ con ở nhà cũng thấy được bầu trời đêm ấy… nên đã mang một cây thông nhỏ về đặt trong phòng.",
 "M5-07": "Trên cành cao nhất, đã có sẵn một ngọn nến nhỏ cháy âm ỉ… Ngọn lửa mang màu hồng rất lạ, chạm gần vẫn thấy còn hơi ấm.",
 "M5-08": "Giờ chỉ cần gắn thêm những ngọn nến còn lại cho đúng dáng chòm sao ngoài rừng… Nếu quên, cứ giữ tay lau lớp sương trên ô cửa kính kia để nhìn lại bầu trời.",
 "M5-09": "Mỗi ngọn nến đặt đúng chỗ lại sáng trong hơn… như một ngôi sao vừa tìm thấy vị trí của mình.",
 "M5-10": "Cả chòm sao đã hiện đủ trên những tán lá xanh… Bầu trời đêm tuyết giờ đang tỏa sáng ngay giữa căn phòng gỗ.",
 "M5-11": "Từ câu chuyện ấy… cây thông thắp đèn bước vào hàng triệu ngôi nhà mỗi dịp cuối năm. Để giữa mùa đông trụi lá, vẫn còn một tán cây không bao giờ quên màu xanh.",
 "M6-01": "Đêm hai mươi tư tháng mười hai, năm một nghìn tám trăm mười tám… Tuyết rơi dày kín những mái nhà ở ngôi làng nhỏ Oberndorf, nước Áo.",
 "M6-02": "Giờ lễ đêm Giáng sinh đã cận kề… nhưng cây đàn ống, loại đàn rất lớn trong nhà thờ, thổi hơi qua hàng trăm ống… bỗng câm bặt. Tương truyền nước lũ hay lũ chuột mùa đông đã làm hỏng ống hơi của nó.",
 "M6-03": "Không có tiếng đàn, cả làng biết hát bằng gì… Cha Joseph Mohr, người lo việc nhà thờ của làng, cầm bài thơ mình viết sẵn, nhờ mang vội qua nhà thầy giáo Franz Gruber.",
 "M6-04": "Trước bậc cửa nhà thầy giáo, một cây đàn ghi-ta nhỏ đã được ai đó đặt dựa sẵn… phủ lên một lớp tuyết rất mỏng.",
 "M6-05": "Trong ánh đèn dầu, thầy giáo Gruber cầm lấy cây đàn… Từng dòng thơ cần tìm ra giai điệu vừa vặn với sáu sợi dây mộc mạc.",
 "M6-06": "Nét nhạc trên giấy nối dần thành một vòng cung êm ái… chậm rãi, nhẹ nhàng như tiếng ru đêm tuyết.",
 "M6-07": "Khoan đã… giai điệu này nghe quen lắm. Tiếng gió qua khe đá, tiếng hộp nhạc, tiếng chuông gió suốt mấy đêm qua… hóa ra đều là những mảnh của bài hát này.",
 "M6-08": "Tối hôm ấy, trong nhà thờ nhỏ không có đàn ống… tiếng ghi-ta mộc mạc vang lên, cả ngôi làng lần đầu tiên cùng hát bài Đêm thánh vô cùng.",
 "M6-09": "Từ góc cây đàn ống bị hỏng, chú chuột nhắt thủ phạm cũng thò đầu ra… ngồi yên lắc lư cái đầu nhỏ theo từng nhịp đàn.",
 "M6-10": "Từ ngôi làng tuyết trắng năm một nghìn tám trăm mười tám ấy… bài hát đi khắp thế giới, được dịch ra hàng trăm thứ tiếng.",
 "M6-11": "Không ai ngờ, khúc ca quen thuộc nhất của mọi mùa Giáng sinh… lại sinh ra vào một đêm cây đàn lớn chẳng chịu kêu.",
 "M7-01": "London, mùa đông năm một nghìn tám trăm bốn mươi ba… Phố xá chìm trong sương lạnh, còn những chiếc túi đưa thư thì nặng trĩu.",
 "M7-02": "Năm ấy, có một ông người Anh tên Henry Cole bận tới mức không kịp viết thư chúc mừng cho từng người quen… Ông liền nhờ họa sĩ vẽ một bức tranh nhỏ rồi in thành nhiều bản.",
 "M7-03": "Đó là những tấm thiệp Giáng sinh đầu tiên… Mỗi tấm thiệp lọt qua khe cửa, bên trong lại có một ô kính sáng đèn.",
 "M7-04": "Vội quá, người đưa thư nhét nhầm luôn cả bé vào chiếc túi da… Chỉ còn chiếc nơ hồng thò ra khỏi miệng túi, ngọ nguậy mãi mới trèo lên được.",
 "M7-05": "Một cơn gió tuyết nhấc bổng chiếc phong bì nhỏ… mang nó bay qua đại dương, tới phố New York mùa đông năm một nghìn tám trăm chín mươi bảy.",
 "M7-06": "Năm ấy, một cô bé tám tuổi tên Virginia viết một lá thư gửi tòa soạn báo… Cô bé chỉ hỏi đúng một câu: Ông Già Noel có thật không?",
 "M7-07": "Người viết báo không cười câu hỏi của cô bé… Ông trả lời bằng một bài báo ngắn, mời người đọc nhìn qua những khung cửa mùa đông.",
 "M7-08": "Ông viết rằng, có những thứ mắt thường chẳng bao giờ chạm thấy… như sự tử tế lặng lẽ, hay một bàn tay sẵn sàng che gió cho người khác.",
 "M7-09": "Nếu không có những điều vô hình ấy… thế giới mùa đông sẽ tối đi biết chừng nào.",
 "M7-10": "Trên bậu cửa sổ phủ tuyết, có một tấm thiệp nhỏ đã đặt sẵn từ lúc nào… Bên ngoài không ghi tên người gửi.",
 "M7-11": "Từ những tấm thiệp đầu tiên ở London tới câu trả lời ở New York… người ta gửi đi những tờ giấy nhỏ mỗi mùa đông, để nhắc nhau rằng những điều thật nhất vẫn luôn ở đó.",
 "M8-01": "Mùa đông năm một nghìn chín trăm mười bốn, giữa cuộc chiến tranh lớn đầu tiên của thế giới… trên một cánh đồng phủ sương giá ở nước Bỉ, Giữa hai bên chiến hào là một khoảng đất trống im phăng phắc.",
 "M8-02": "Đêm hai mươi tư tháng mười hai năm ấy… lạnh tới mức tưởng như cả không khí cũng đóng băng. Dọc mép hào có mấy nhánh thông nhỏ và vài mẩu nến.",
 "M8-03": "Không ai ra lệnh… chỉ có vài bàn tay đặt những cây thông nhỏ lên bờ đất, rồi châm một ngọn nến đầu tiên.",
 "M8-04": "Bên kia bãi sương mù, bóng tối khẽ động đậy… Một đốm sáng màu hồng vừa bật lên, đúng hướng đối diện.",
 "M8-05": "Rồi thêm ba ngọn nến chớp sáng chậm rãi, theo nhịp mở đầu của một giai điệu quen… Bên này thắp một ngọn, bên kia liền trả lời một ngọn.",
 "M8-06": "Từ bên kia khoảng tối, một giọng hát rất khẽ cất lên… Bài Đêm thánh vô cùng của ngôi làng nhỏ nước Áo năm xưa.",
 "M8-07": "Bên này lặng đi một nhịp… rồi hát nối theo. Từng ngọn nến sáng dọc cả hai bờ, xóa mờ vạch ranh giới giữa bãi tuyết.",
 "M8-08": "Một người lính đặt lên đầu bé chiếc mũ len quá khổ, tụt che kín cả mắt… Rồi người lính ấy khẽ cúi xuống, xắn gọn vành mũ lên cho bé thấy đường.",
 "M8-09": "Đêm Giáng sinh năm một nghìn chín trăm mười bốn, câu chuyện có thật ấy đã xảy ra… Lính hai bên bước ra khoảng đất trống ở giữa, bắt tay nhau giữa màn tuyết.",
 "M8-10": "Giữa bãi đất từng im phăng phắc ấy… chiếc đèn lồng hồng vẫn đứng yên chờ từ lúc nào.",
 "M8-11": "Suốt đêm hôm ấy, không có tiếng động nào phá vỡ bài hát… Khi người ta chịu thắp một đốm sáng lên trước, bóng tối tự khắc dừng lại.",
 "MC-01": "Cả tám mảnh của mùa Giáng sinh đã nằm đủ trên hai bậu cửa sổ… Lửa, ngôi sao, hang đá, chiếc tất, cây thông, bài hát, tấm thiệp, và sự bình yên.",
 "MC-02": "Một ô cửa đã sáng quầng ấm rồi… Chỉ còn chờ một bàn tay nữa ở đầu bên kia.",
 "MC-03": "Cứ để ngọn đèn thở nhẹ ở đây… Đêm Giáng sinh này, ánh sáng sẽ không bao giờ tắt trước.",
 "MK-01": "Khoảnh khắc hai bàn tay cùng chạm… vạch tối giữa hai thành phố liền tan biến.",
 "MK-02": "Hóa ra, người gác đèn của cuốn sách chẳng ở đâu xa… Suốt bốn đêm dài, mỗi đoạn đường đều đã có một bàn tay đi trước một nhịp.",
 "MK-03": "Và không chỉ đi trước… hai bước chân ấy, từ đầu đến cuối, vẫn luôn đi cùng nhau.",
};
const KE = { buf: {}, on: 0, bus: null, line: null, nhip: {} };
fetch('am/ke/nhip.json?v=9').then((r) => r.json()).then((j) => { KE.nhip = j; }).catch(() => {});
// mọi nhạc nền đi qua một nút chung để hạ nhỏ khi có giọng kể
function musBus() { if (!KE.bus) { KE.bus = ac.createGain(); KE.bus.connect(master); } return KE.bus; }
function keLoad(ids) {
  if (!ac) return;
  ids.forEach((id) => {
    if (KE.buf[id] !== undefined) return; KE.buf[id] = 'dang';
    fetch('am/ke/' + id + '.mp3?v=7').then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).then((b) => ac.decodeAudioData(b)).then((x) => { KE.buf[id] = x; }).catch(() => { KE.buf[id] = null; });
  });
}
// chia câu kể thành từng cụm theo chỗ ngắt hơi; có nhịp đo sẵn thì dùng, không thì chia theo độ dài chữ
function keCum(id, dur) {
  const n = KE.nhip[id];
  if (n && Math.abs(n.d - dur) < 0.6) return n.c.map(([a, s], i) => ({ s, a, b: i + 1 < n.c.length ? n.c[i + 1][0] : n.e }));
  const txt = KE_CHU[id] || ''; const parts = txt.split(/(?<=…)\s+|(?<=[.?!])\s+/).filter(Boolean);
  const tot = parts.reduce((x, p) => x + p.length + 10, 0); let acc = 0;
  return parts.map((s) => { const a = (acc / tot) * dur; acc += s.length + 10; return { s, a, b: (acc / tot) * dur }; });
}
// kể một câu; xong thì gọi done. Chưa tải xong thì đợi tối đa 4 giây, hỏng thì chỉ hiện chữ.
// các câu kể xếp hàng: câu trước đọc xong, nghỉ một nhịp, câu sau mới vào (không bao giờ hai giọng chồng nhau)
KE.chain = Promise.resolve();
KE.cho = 0; // số câu còn đang chờ hoặc đang đọc
const keRanh = () => KE.cho === 0 && !KE.on;
function ke(id, done) {
  KE.cho++;
  KE.chain = KE.chain.then(() => new Promise((r) => keNow(id, () => { setTimeout(() => { KE.cho--; r(); }, FAST ? 50 : 450); if (done) done(); })));
}
function keNow(id, done, waited = 0) {
  const b = KE.buf[id], txt = KE_CHU[id] || '';
  if (b === 'dang' && waited < 4000) { setTimeout(() => keNow(id, done, waited + 150), 150); return; }
  KE.on++; ramp(musBus().gain, 0.32, 0.7);
  const fin = () => { KE.on = Math.max(0, KE.on - 1); if (!KE.on) ramp(musBus().gain, 1, 1.6); if (done) done(); };
  if (FAST) { keLine(id, 0.9); setTimeout(fin, 400); return; }
  if (!b || b === 'dang') { const sec = 1.8 + txt.length * 0.062; keLine(id, sec); setTimeout(fin, sec * 1000); return; }
  const s = ac.createBufferSource(); s.buffer = b; const gn = ac.createGain(); gn.gain.value = 1.15;
  s.connect(gn).connect(master); s.onended = () => setTimeout(fin, 700); s.start(ac.currentTime + 0.05);
  keLine(id, b.duration, 50);
}
// nhạc mở chương: một nền ấm dâng chậm, rồi vài nốt chuông ngân đi lên (vào chương nhẹ nhàng, không đột ngột)
function moChuong(root = 60) {
  if (!ac) return; const t = ac.currentTime + 0.1;
  tone(t, hz(root - 12), hz(root - 12), 0.035, 7, 'sine', master, 2.4); tone(t, hz(root - 5), hz(root - 5), 0.02, 6.5, 'sine', master, 2.8);
  [0, 4, 7, 12, 16].forEach((d, i) => glass(t + 1.4 + i * 0.42, root + 12 + d, 0.026 - i * 0.002, 3.6, 0.92));
}
// tắt dần âm nền của một chương (khi sang chương khác)
function hushAll(o, sec = 3) { if (!o) return; for (const k in o) if (o[k] && o[k].g) ramp(o[k].g.gain, 0, sec); }
// gió "thở": lúc to lúc gần im, không rền liên tục
const breath = (now) => { const v = 0.5 + 0.5 * Math.sin(now * 0.00031) * Math.sin(now * 0.00017 + 1); return 0.25 + 0.75 * v * v; };
const keP = (id) => new Promise((r) => ke(id, r));
const waitMs = (ms) => new Promise((r) => setTimeout(r, FAST ? Math.min(ms, 200) : ms));
// chữ của giọng kể: hiện từng cụm như phụ đề phim, mỗi cụm mờ vào lúc giọng đọc tới, mờ ra khi sang cụm sau
function keLine(id, dur, delay = 0) { const t0 = performance.now() + delay; KE.line = { t0, cum: keCum(id, dur) }; }
// mép dưới và cỡ chữ theo phần màn hình thật sự nhìn thấy (điện thoại ngang bị cắt trên/dưới)
function keView() { const bot = Math.min(H, (innerHeight - OY) / S); const fs = clamp(17 / S, 32, 46); return { bot, fs }; }
function keWrap(c, s, max) { const rows = []; let row = ''; for (const w of s.split(' ')) { const tr = row ? row + ' ' + w : w; if (c.measureText(tr).width > max && row) { rows.push(row); row = w; } else row = tr; } if (row) rows.push(row); return rows; }
OVER.push((c, now) => {
  const L = KE.line; if (!L) return;
  const t = (now - L.t0) / 1000; let band = 0;
  const V = keView(); c.font = `${V.fs}px ${HAND}`;
  for (const q of L.cum) {
    const last = q === L.cum[L.cum.length - 1], a = smooth(q.a + 0.08, q.a + 0.5, t) * (1 - (last ? smooth(q.b + 0.3, q.b + 1, t) : smooth(q.b - 0.25, q.b + 0.05, t)));
    if (a <= 0.001) continue;
    band = Math.max(band, a);
    if (!q.rows || q.fs !== V.fs) { q.rows = keWrap(c, q.s, 1100); q.fs = V.fs; }
    const lh = V.fs * 1.3, y0 = V.bot - V.fs * 1.2 - (q.rows.length - 1) * lh, rise = (1 - smooth(q.a - 0.05, q.a + 0.6, t)) * 8;
    q.rows.forEach((r, i) => text(c, r, W / 2, y0 + i * lh + rise, V.fs, a * 0.94, 'center', '246,238,224'));
  }
  if (band <= 0 && t > 2 && L.cum.every((q) => t > q.b + 1)) KE.line = null;
});
// dải tối mờ dưới chữ (vẽ trước chữ)
OVER.unshift((c, now) => {
  const L = KE.line; if (!L) return; const t = (now - L.t0) / 1000;
  const a = Math.max(...L.cum.map((q) => smooth(q.a - 0.3, q.a + 0.4, t) * (1 - smooth(q.b + 0.3, q.b + 1, t))), 0);
  if (a <= 0) return;
  c.save(); c.globalAlpha = a * 0.6; const bot = keView().bot; c.translate(0, bot - H); const gr = c.createLinearGradient(0, H - 190, 0, H); gr.addColorStop(0, 'rgba(6,4,12,0)'); gr.addColorStop(0.5, 'rgba(6,4,12,.8)'); gr.addColorStop(1, 'rgba(6,4,12,.92)'); c.fillStyle = gr; c.fillRect(-400, H - 190, W + 800, 600); c.restore();
});
