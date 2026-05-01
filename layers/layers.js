var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Zone_1 = new ol.format.GeoJSON();
var features_Zone_1 = format_Zone_1.readFeatures(json_Zone_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zone_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zone_1.addFeatures(features_Zone_1);
var lyr_Zone_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zone_1, 
                style: style_Zone_1,
                popuplayertitle: 'ฐานข้อมูลร้านอาหารเเถว มข. - Zone กังสดาร',
                interactive: true,
    title: 'ฐานข้อมูลร้านอาหารเเถว มข. - Zone กังสดาร<br />\
    <img src="styles/legend/Zone_1_0.png" /> การศึกษา<br />\
    <img src="styles/legend/Zone_1_1.png" /> คาเฟ่<br />\
    <img src="styles/legend/Zone_1_2.png" /> บริการ<br />\
    <img src="styles/legend/Zone_1_3.png" /> ร้านขายอุปกรณ์<br />\
    <img src="styles/legend/Zone_1_4.png" /> ร้านอาหาร<br />\
    <img src="styles/legend/Zone_1_5.png" /> ร้านอุปกรณ์<br />\
    <img src="styles/legend/Zone_1_6.png" /> อื่นๆ<br />\
    <img src="styles/legend/Zone_1_7.png" /> <br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_Zone_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Zone_1];
lyr_Zone_1.set('fieldAliases', {'ชื่อร้าน': 'ชื่อร้าน', 'ลักษณะ': 'ลักษณะ', 'Latitude': 'Latitude', 'Longtitude': 'Longtitude', 'เพจ': 'เพจ', 'ไอดีไลน์': 'ไอดีไลน์', 'อิเมลล์': 'อิเมลล์', 'เบอร์โทร': 'เบอร์โทร', 'สถานะการติดต่อ': 'สถานะการติดต่อ', 'การตอบรับ': 'การตอบรับ', });
lyr_Zone_1.set('fieldImages', {'ชื่อร้าน': 'TextEdit', 'ลักษณะ': 'TextEdit', 'Latitude': 'TextEdit', 'Longtitude': 'TextEdit', 'เพจ': 'TextEdit', 'ไอดีไลน์': 'TextEdit', 'อิเมลล์': 'TextEdit', 'เบอร์โทร': 'TextEdit', 'สถานะการติดต่อ': 'CheckBox', 'การตอบรับ': 'TextEdit', });
lyr_Zone_1.set('fieldLabels', {'ชื่อร้าน': 'no label', 'ลักษณะ': 'no label', 'Latitude': 'no label', 'Longtitude': 'no label', 'เพจ': 'no label', 'ไอดีไลน์': 'no label', 'อิเมลล์': 'no label', 'เบอร์โทร': 'no label', 'สถานะการติดต่อ': 'no label', 'การตอบรับ': 'no label', });
lyr_Zone_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});