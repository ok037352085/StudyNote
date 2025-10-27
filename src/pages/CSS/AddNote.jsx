import { db } from '../../firebase'
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore'

export default function AddNotes() {

  const addFlexboxNote = async () => {
    const noteRef = doc(db,'notes','flexbox')

    const noteData = {
        title: 'Flexbox 筆記',
        category: 'css',
        slug: 'flexbox',
        updateAt: new Date(),
        description: 'Flexbox 是 CSS 的彈性排版系統，可以讓元素在主軸與交叉軸上靈活地對齊與分配空間。',
        sections: [
          {
            title: 'flex容器的屬性',
            items: [
              {
                subtitle: 'flex-direction：決定排列方向',
                content: [
                  'row：由左至右橫向排列（系統默認）',
                  'row-reverse：由右至左排列',
                  'column：由上至下排列',
                  'column-reverse：由下至上排列'
                ]
              },
              {
                subtitle: 'flex-wrap：是否換行',
                content: ['nowrap：不換行', 'wrap：換行', 'wrap-reverse：反向換行']
              },
              {
                subtitle: 'justify-content：決定flex基於主軸的對齊方式',
                content: [
                    'flex-start：靠左對齊（系統默認）',
                    'flex-end：靠右對齊',
                    'center：居中對齊',
                    'space-between：兩端對齊，元素間等距',
                    'space-around：每個元素兩側等距',
                    'space-evenly：均勻分布'
                ]
              },
              {
                subtitle: 'align-items：決定flex基於交叉軸的對齊方式',
                content: [
                    'stretch：預設占滿整個容器高度（系統默認）',
                    'flex-start：對齊交叉軸起點',
                    'flex-end：對齊交叉軸終點',
                    'center：居中對齊',
                    'baseline：以項目的第一項為基準對齊'
                ]
              },
              {
                subtitle: 'align-content：決定flex項目在交叉軸的對齊方式（flexwrap：wrap時才有用）',
                content: [
                    'stretch：占滿交叉軸（系統默認）',
                    'flex-start：對齊交叉軸起點',
                    'flex-end：對齊交叉軸終點',
                    'center：居中對齊',
                    'space-between：兩端對齊',
                    'space-around：每個項目兩側間隔相等'
                ]
              },
              {
                subtitle: 'gap：定義項目間的間隙',
                content: [
                    'gap：行和列間距都相等',
                    'row-gap：單獨設置行間距',
                    'column-gap：單獨設置列間距'
                ]
              }
            ]
          },
          {
            title: 'flex項目的屬性',
            items: [
              {
                subtitle: 'flex-grow：定義項目在剩餘空間的放大比例',
                content: ['默認值：0（不放大）', '數值越大佔據越多空間']
              },
              {
                subtitle:'flex-shrink：定義項目在空間不足時的縮小比例',
                content:['默認值：1（空間不足時等比縮小）','數值越大，縮小比例越大; 0表示不縮小']
              },
              {
                subtitle:'flex-basis：定義項目在伸縮前的初始大小',
                content:['默認值：auto（項目本身的大小）','可設為具體尺寸（px, %, rem等']
              },
              {
                subtitle:'flex：flex-grow, flex-shrink, flex-basis的簡寫',
                content:['默認值：0 1 auto','flex: 1; 等同於 flex: 1 1 0%;','flex: none; 等同於 flex: 0 0 auto;']
              },
              {
                subtitle: 'align-self：允許單個項目有與其他項目不同的對齊方式，覆蓋align-items屬性',
                content: ['auto（默認）', 'flex-start', 'flex-end', 'center', 'stretch']
              }
            ]
          }
        ]
      }
      try {
        const docSnap = await getDoc(noteRef)
        if(docSnap.exists()) {
          await updateDoc(noteRef, noteData)
          alert('felxbox 筆記更新成功')
        }else {
          await setDoc(noteRef, noteData)
          alert('新增一筆flexbdox文件')
        }
      }catch(e) {
        console.error("上船失敗:", e)
      }
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>筆記資料上傳</h2>
      <button onClick={addFlexboxNote}>上傳 Flexbox 筆記</button>
    </div>
  )
}
