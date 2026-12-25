'use strict';
// GIỌNG KỂ của cuốn sách: phát am/ke3/<mã>.mp3 (giọng Lệ Thủy, tools/dem-dai/ghep-giong.py làm sạch và khớp nhịp; am/ke2 là giọng cũ ghi từ Gemini, trang giong.html dùng làm mẫu), chữ hiện ở chân trang,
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
 "M8-01": "Mùa đông năm một nghìn chín trăm mười bốn, giữa cuộc chiến tranh lớn đầu tiên của thế giới… trên một cánh đồng phủ sương giá ở nước Bỉ. Giữa hai bên chiến hào là một khoảng đất trống im phăng phắc.",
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
fetch('am/ke3/nhip.json?v=1').then((r) => r.json()).then((j) => { KE.nhip = j; }).catch(() => {});
// mọi nhạc nền đi qua một nút chung để hạ nhỏ khi có giọng kể
function musBus() { if (!KE.bus) { KE.bus = ac.createGain(); const e = KE.eq = ac.createBiquadFilter(); e.type = 'peaking'; e.frequency.value = 1900; e.Q.value = 0.55; e.gain.value = 0; KE.bus.connect(e).connect(master); } return KE.bus; }
// có người nói: nhạc lùi vừa phải và khoét đúng dải của giọng, nên nhạc vẫn ôm quanh lời mà không át; hết lời thì dâng lại
const KE_NHAC = { dua9: 0.34, tiec9: 0.36 }, KE_MO = 0.5; // hai cảnh nhạc sẵn đã to thì lùi nhiều hơn
function nhuong(k, s) { ramp(musBus().gain, k, s); ramp(KE.eq.gain, k < 0.7 ? -6.5 : 0, s); }
const nhuongKe = (tieng, s) => nhuong(tieng ? KE_NHAC[V.cur] || KE_MO : 0.85, s);
function keLoad(ids) {
  if (!ac) return;
  ids.forEach((id) => {
    if (KE.buf[id] !== undefined) return; if (KE.nhip['M0-01'] && !KE.nhip[id]) { KE.buf[id] = null; return; } KE.buf[id] = 'dang'; // câu chỉ có chữ, không có tiếng
    fetch('am/ke3/' + id + '.mp3?v=1').then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).then((b) => ac.decodeAudioData(b)).then((x) => { KE.buf[id] = x; }).catch(() => { KE.buf[id] = null; });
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
// ---------- xếp lượt lời kể ----------
// Người chơi có thể đi nhanh hơn lời kể. Mấy luật để chữ, tiếng và hình không bao giờ lộn thứ tự:
//  1. Câu của cảnh nào chỉ kể ở cảnh ấy. Sang cảnh khác thì câu đang đọc nhỏ dần rồi thôi, câu chưa kịp đọc bỏ luôn.
//  2. Đã kể tới việc sau thì không quay lại kể việc trước.
//  3. ke(): đợi câu trước đọc xong mới vào lượt. ke(…, { ngay: 1 }): việc mới vừa xảy ra, câu cũ dừng ở chỗ lặng gần nhất.
//     keQua(mã): việc của câu ấy người chơi làm xong rồi, thôi kể.
//  4. { khi: { 1: f } }: giọng đọc tới cụm thứ hai thì gọi f (hình đi theo lời). { doi: { 1: f } }: tới cụm thứ hai thì ngưng, chờ f() đúng rồi đọc tiếp (lời đợi hình).
//  5. Giờ của chữ tính theo đồng hồ của tiếng: máy có khựng tiếng thì chữ cũng đợi.
Object.assign(KE, { hang: [], dang: null, moc: 0, nghi: 0, tren: 0, mo: 0 });
const KE_MA = ['M0', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'MC', 'MK', 'MJ', 'MT'], KE_O = {}; // KE_O: mã câu -> những cảnh được kể câu ấy
for (const [canh, ma, a, b] of [
  ['sach', 'M0', 1, 4], ['yule', 'M1', 1, 11], ['het1', 'M1', 12, 12], ['gac2', 'M2', 1, 2], ['sa', 'M2', 3, 11], ['het2', 'M2', 12, 12],
  ['bl', 'M3', 1, 5], ['chuong', 'M3', 6, 10], ['het3', 'M3', 11, 12], ['myra', 'M4', 1, 10], ['het4', 'M4', 11, 12],
  ['rung', 'M5', 1, 6], ['nha', 'M5', 7, 10], ['het5', 'M5', 11, 11], ['lang', 'M6', 1, 1], ['nhatho', 'M6', 2, 3], ['lang', 'M6', 4, 4], ['gruber', 'M6', 5, 7], ['hat', 'M6', 8, 9], ['het6', 'M6', 10, 11],
  ['london', 'M7', 1, 4], ['bay', 'M7', 5, 5], ['ny', 'M7', 6, 10], ['het7', 'M7', 11, 11], ['hao', 'M8', 1, 10], ['het8', 'M8', 11, 11], ['cho2338', 'MC', 1, 3], ['cho2338', 'MK', 1, 2], ['ket', 'MK', 2, 3],
  ['chuong9', 'MJ', 1, 2], ['pho9', 'MJ', 3, 4], ['dua9', 'MJ', 5, 6], ['khep9', 'MT', 0, 3], ['kho9', 'MT', 4, 5], ['trang9', 'MT', 6, 9], ['giai9', 'MT', 10, 11], ['lau9', 'MT', 12, 14], ['vutru9', 'MT', 15, 16], ['traidat9', 'MT', 17, 19], ['tiec9', 'MT', 20, 22],
]) for (let i = a; i <= b; i++) { const id = ma + '-' + String(i).padStart(2, '0'); (KE_O[id] || (KE_O[id] = [])).push(canh); }
const KE_THEM = { 'M2-05': 1 }; // câu kể thêm cho vui: chỉ kể lúc đang rảnh
const keSo = (id) => (id === 'MT-14' ? 1212.5 : KE_MA.indexOf(id.slice(0, 2)) * 100 + +id.slice(3)); // thứ tự câu (MT-14 đọc trước MT-13)
const keOday = (id, canh = V.cur) => !KE_O[id] || KE_O[id].includes(canh);
const keRanh = () => !KE.dang && !KE.hang.length && performance.now() >= KE.nghi; // không còn câu nào đang đọc hay đang chờ
const keDoiRanh = () => new Promise((ok) => { const f = () => (keRanh() ? ok() : setTimeout(f, 60)); f(); });
function ke(id, done, o = {}) {
  if (!keOday(id)) return; // cảnh ấy đã qua: lời của nó thôi luôn, đoạn kịch bản đang chờ lời ấy cũng dừng theo
  const so = keSo(id), x = { id, done, khi: o.khi, doi: o.doi };
  if (KE_THEM[id] ? !keRanh() : so < KE.moc) { keBo(x); return; }
  if (!KE_THEM[id]) KE.moc = so;
  if (o.ngay) { KE.hang.splice(0).forEach(keBo); if (KE.dang) keThoi(KE.dang); }
  KE.hang.push(x); keBuoc();
}
// câu bị bỏ: không đọc nữa, nhưng việc trên hình gắn với nó vẫn phải xảy ra
function keBo(x) { setTimeout(() => { if (x.khi) for (const k in x.khi) x.khi[k](); if (x.done) x.done(); }, 0); }
function keQua(id, giu) { // giu: chỉ thôi đúng câu ấy, câu trước nó cứ đọc cho hết
  const so = keSo(id), thoi = (x) => (giu ? x.id === id : keSo(x.id) <= so); KE.moc = Math.max(KE.moc, so + 0.5);
  KE.hang = KE.hang.filter((x) => (thoi(x) ? (keBo(x), false) : true));
  if (KE.dang && thoi(KE.dang)) keThoi(KE.dang);
}
// giây thứ mấy của câu đang đọc
function keGio(d, now) {
  const dt = clamp(now - d.truoc, 0, 250); d.truoc = Math.max(d.truoc, now);
  if (d.cho) return d.tt;
  if (!d.src) { d.tt += dt / 1000; return d.tt; }
  const a = ac.currentTime; d.tt = a - d.bat - d.tre;
  if (a !== d.a) { d.a = a; d.dung = 0; } else if (!document.hidden && (d.dung += dt) > 2500) { try { d.src.stop(); } catch (e) { /* đã dừng */ } d.src = null; } // tiếng đứng hẳn: chữ tự đi tiếp, không bắt người chơi đợi mãi
  return d.tt;
}
const KE_VANG = { nhatho: 0.13, hat: 0.12, lau9: 0.13, tiec9: 0.11, sa: 0.1, bl: 0.1, vutru9: 0.12, traidat9: 0.12 };
function keTieng(d, tu) { // phát tiếng của câu từ giây thứ `tu`
  const s = ac.createBufferSource(), g = ac.createGain(), t = ac.currentTime + 0.05; s.buffer = d.b; g.gain.value = 1.15; s.connect(g).connect(master); if (verb) { const w = ac.createGain(); w.gain.value = KE_VANG[V.cur] || 0.07; g.connect(w).connect(verb); } s.start(t, tu); // chút vang của căn phòng để giọng nằm trong cảnh
  Object.assign(d, { src: s, g, bat: t - tu, a: -1, dung: 0, tre: Math.min(0.35, ac.outputLatency || 0) });
}
function keDoc(x, now) {
  const b = KE.buf[x.id], tieng = !FAST && b && b !== 'dang', dur = FAST ? 0.9 : tieng ? b.duration : 1.8 + (KE_CHU[x.id] || '').length * 0.062;
  const d = { ...x, dur, cum: keCum(x.id, dur), het: FAST ? 0.4 : tieng ? dur + 0.7 : dur, tt: 0, truoc: now, qua: -1, b: tieng ? b : null };
  if (tieng) keTieng(d, 0);
  KE.dang = KE.line = d; KE.on = 1; nhuongKe(tieng, 0.6);
}
function keXong(d, now, nghi) {
  KE.dang = null; KE.on = 0; KE.nghi = now + (FAST ? 50 : nghi || (d.cat === undefined ? 450 : 150)); if (!KE.hang.length) nhuong(1, 1.6);
  if (d.khi) for (let i = d.qua + 1; i < d.cum.length; i++) if (d.khi[i]) d.khi[i]();
  if (d.done) d.done();
}
// nhịp của người kể: chạy mỗi khung hình, và mỗi 60 ms phòng khi máy bỏ khung
function keBuoc() {
  const now = performance.now(), d = KE.dang;
  if (!d) {
    const x = KE.hang[0]; if (!x || now < KE.nghi) return;
    if (KE.buf[x.id] === 'dang' && now - (x.luot || (x.luot = now)) < 4000) return; // tiếng đang tải: đợi một chút, lâu quá thì chỉ hiện chữ
    KE.hang.shift(); keDoc(x, now); return;
  }
  if (d.cho) { // đang ngưng chờ hình
    if (d.cat === undefined && !d.doi[d.cho]()) return;
    const i = d.cho, q = d.cum[i]; d.cum[i - 1].tat = 1; d.cho = 0; if (d.cat !== undefined) { keXong(d, now); return; } d.qua = i;
    d.tt = q.a - 0.2; if (d.b) keTieng(d, d.tt); KE.on = 1; nhuongKe(d.b, 0.5); if (d.khi && d.khi[d.qua]) d.khi[d.qua](); return;
  }
  const t = keGio(d, now);
  while (d.cat === undefined && d.qua + 1 < d.cum.length) {
    const i = d.qua + 1, giu = i && !FAST && d.doi && d.doi[i]; if (i && t < d.cum[i].a - (giu ? 0.36 : 0.12)) break;
    if (giu && !giu()) { d.cho = i; d.choT = now; if (d.src) { ramp(d.g.gain, 0, 0.06); d.src.stop(ac.currentTime + 0.1); d.src = null; } KE.on = 0; nhuong(1, 1.2); return; }
    d.qua = i; if (d.khi && d.khi[i]) d.khi[i](); if (KE.dang !== d) return;
  }
  if (t >= d.het) keXong(d, now);
}
setInterval(keBuoc, 60);
// dừng câu đang đọc ở chỗ lặng gần nhất; sắp hết câu thì cho đọc nốt
function keThoi(d) {
  if (d.cat !== undefined) return; const t = keGio(d, performance.now());
  if (d.cho) { d.cat = t; return; }
  if (d.dur - t < 1.5) { d.het = Math.min(d.het, d.dur + 0.2); return; }
  keDung(d, keLang(d, t + 0.12, t + 2.2), 0.1);
}
function keDung(d, tc, mo) { // câu dừng ở giây tc, tiếng nhỏ dần trong `mo` giây
  d.cat = tc; d.het = tc + mo + 0.1; for (const q of d.cum) { if (q.a >= tc) q.tat = 1; else if (q.b >= tc) { q.b = tc; q.cat = 1; } }
  if (d.src) { const n = ac.currentTime, at = Math.max(n, d.bat + tc), G = d.g.gain; G.cancelScheduledValues(n); G.setValueAtTime(1.15, n); G.setValueAtTime(1.15, at); G.linearRampToValueAtTime(0, at + mo); try { d.src.stop(at + mo + 0.02); } catch (e) { /* đã dừng */ } }
}
function keLang(d, a, b) { // tìm chỗ lặng đầu tiên trong khoảng a…b giây (giữa hai tiếng, hoặc chỗ ngắt hơi)
  const q = d.cum.find((x) => x.b > a); if (q) b = Math.min(b, q.b);
  if (!d.src) return q && q.b - a < 2.4 ? q.b : a + 0.8; // chỉ có chữ
  const x = d.b.getChannelData(0), sr = d.b.sampleRate, n = Math.round(sr * 0.02), E = [];
  for (let s = Math.round(a * sr); s + n < Math.min(b * sr, x.length); s += n) { let e = 0; for (let i = 0; i < n; i += 3) e += x[s + i] * x[s + i]; E.push(Math.sqrt(e * 3 / n)); }
  if (!E.length) return a;
  const to = Math.max(...E); let dai = 0; for (let i = 0; i < E.length; i++) { dai = E[i] < to * 0.09 ? dai + 1 : 0; if (dai >= 4) return a + (i - 1) * 0.02; }
  let k = 0, m = 1e9; for (let i = 0; i < E.length; i++) { const v = (E[i - 1] ?? E[i]) + E[i] + (E[i + 1] ?? E[i]) + i * to * 0.004; if (v < m) { m = v; k = i; } } return a + k * 0.02;
}
// chạm để bỏ qua: giọng nhỏ dần rồi thôi, việc tiếp theo chạy ngay
function keCat() { const d = KE.dang; if (!d) return; const now = performance.now(); d.cho = 0; keDung(d, keGio(d, now), 0.35); keXong(d, now, 450); }
// chạm lúc đang ngồi xem: qua cụm chữ sau; đang ở cụm cuối thì thôi câu. Cụm vừa hiện, chưa đủ lâu để đọc lướt (câu dài đợi lâu hơn) thì bỏ qua cái chạm
function keTiep() {
  const d = KE.dang; if (!d || d.cho || d.cat !== undefined) return false; const t = keGio(d, performance.now()), q = d.cum[d.qua]; if (!q || t - q.a < 0.5 + q.s.length * 0.018) return true;
  if (d.qua + 1 >= d.cum.length) { keCat(); return true; }
  const a = Math.max(0, d.cum[d.qua + 1].a - 0.1); if (d.src) { ramp(d.g.gain, 0, 0.08); d.src.stop(ac.currentTime + 0.12); keTieng(d, a); } else d.tt = a; return true;
}
// sang cảnh mới (loi.js gọi trong go): lời của cảnh cũ không theo sang
function keSang(canh) {
  if (ac) keLoad(Object.keys(KE_O).filter((id) => KE_O[id].includes(canh))); // vào thẳng cảnh nào cũng có sẵn tiếng của cảnh ấy
  KE.moc = 0; KE.hang = KE.hang.filter((x) => keOday(x.id, canh)); const d = KE.dang; if (!d || keOday(d.id, canh)) return;
  const now = performance.now(), t = keGio(d, now); if (d.cho) { d.cum[d.cho - 1].tat = 1; d.cho = 0; } keDung(d, t, 0.4); KE.dang = null; KE.on = 0; KE.nghi = now + 500; if (!KE.hang.length) nhuong(1, 1.6);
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
const keP = (id, o) => new Promise((r) => ke(id, r, o));
const waitMs = (ms) => new Promise((r) => setTimeout(r, FAST ? Math.min(ms, 200) : ms));
// chữ của giọng kể: hiện từng cụm như phụ đề phim, cụm mới lên đúng lúc giọng đọc tới, cụm cũ tắt trong chỗ ngắt hơi
// mép dưới và cỡ chữ theo phần màn hình thật sự nhìn thấy (điện thoại ngang bị cắt trên/dưới)
function keView() { const bot = Math.min(H, (KC - OY) / S); const fs = clamp(17 / S, 32, 46); return { bot, fs }; }
function keChia(c, s, max) { const rows = []; let row = ''; for (const w of s.split(' ')) { const tr = row ? row + ' ' + w : w; if (c.measureText(tr).width > max && row) { rows.push(row); row = w; } else row = tr; } if (row) rows.push(row); return rows; }
function keWrap(c, s, max) { const R0 = keChia(c, s, max), n = R0.length; if (n < 2) return R0; for (let w = c.measureText(s).width / n; w < max; w += 24) { const r = keChia(c, s, w); if (r.length === n) return r; } return R0; } // hai dòng thì chia cho đều, không để dòng dưới còn trơ vài chữ
function keMo(L, now) { // độ rõ của từng cụm lúc này; trả về độ rõ lớn nhất
  const t = keGio(L, now), n = L.cum.length; let m = 0;
  L.cum.forEach((q, i) => {
    q.m = q.tat ? 0 : L.cho ? (i === L.cho - 1 ? 1 - smooth(500, 1300, now - L.choT) : 0)
      : smooth(q.a - 0.12, q.a + 0.24, t) * (1 - (q.cat ? smooth(q.b, q.b + 0.3, t) : i === n - 1 ? smooth(q.b + 0.3, q.b + 1, t) : smooth(q.b - 0.36, q.b - 0.12, t)));
    m = Math.max(m, q.m);
  });
  if (KE.dang !== L && m <= 0 && t > 0.5) KE.line = null;
  return m;
}
OVER.push((c, now) => {
  const L = KE.line; KE.tren = 0; if (!L || KE.mo <= 0.001) return;
  const V = keView(); c.font = `${V.fs}px ${HAND}`;
  for (const q of L.cum) {
    if (!(q.m > 0.001)) continue;
    if (!q.rows || q.fs !== V.fs) { q.rows = keWrap(c, q.s, 1100); q.fs = V.fs; }
    const lh = V.fs * 1.3, y0 = V.bot - V.fs * 1.2 - (q.rows.length - 1) * lh;
    if (q.m > 0.05) KE.tren = KE.tren ? Math.min(KE.tren, y0 - V.fs) : y0 - V.fs;
    q.rows.forEach((r, i) => text(c, r, W / 2, y0 + i * lh, V.fs, q.m * 0.94, 'center', '246,238,224'));
  }
});
// dải tối mờ dưới chữ (vẽ trước chữ); cũng là chỗ gọi nhịp người kể mỗi khung hình
OVER.unshift((c, now) => {
  keBuoc(); const L = KE.line, a = KE.mo = L ? keMo(L, now) : 0; if (a <= 0) return;
  c.save(); c.globalAlpha = a * 0.6; const bot = keView().bot; c.translate(0, bot - H); const gr = c.createLinearGradient(0, H - 190, 0, H); gr.addColorStop(0, 'rgba(6,4,12,0)'); gr.addColorStop(0.5, 'rgba(6,4,12,.8)'); gr.addColorStop(1, 'rgba(6,4,12,.92)'); c.fillStyle = gr; c.fillRect(-400, H - 190, W + 800, 600); c.restore();
});
