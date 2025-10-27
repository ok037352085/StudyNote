import { db } from '../../firebase'
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore'

export default function AddNotes() {

  const addFlexboxNote = async () => {
    const noteRef = doc(db,'notes','grid')

    const noteData = {
        title: 'Grid 筆記',
        category: 'css',
        slug: 'grid',
        updateAt: new Date(),
        description: 'Grid 是二維的網格系統，可以同時控制列與欄的排版，是現代網頁的重要佈局工具。',
        sections: [
          {
            title: 'Grid的屬性',
            items: [
              {
                subtitle: 'grid-template-columns：定義行的寬度及數量',
                content: [
                  'none：默認值，不指定列的大小',
                  'auto：列的大小由容器大小及內容大小決定',
                  'max-content：大小設置為該列中最大元素的大小',
                  'min-content：大小設置為該列中最小元素的大笑',
                  'length：長度值',
                  'initial：將該屬性設定為默認值',
                  'inherit：從父元素繼承該屬性'
                ]
              },
              {
                subtitle: 'grid-template-rows：定義列的高度及數量',
                content: ['和columns樣，但是設定縱向的單位']
              },
              {
                subtitle: 'grid-template-areas：使用命名方式定義區域',
                content: [
                  'grid-area屬性可以對網格元素命名',
                  '命名的元素可以通過容器的grid-template-area引用',
                  '每行由 " " 定義，以空格分隔',
                  '. 號表示沒有名稱的網格項目'
                ]
              },
              {
                subtitle: 'grid-template：以上三種屬性的縮寫寫法',
                content: [
                  'none：默認值，不指定行與列的大小',
                  'grid-template-rows/grid-template-columns：指定行與列的大小',
                  'grid-temaplate-areas：使用網格元素的名稱來佈局網格',
                  'initial：將此屬性設定為默認值',
                  'inherit：從父元素繼承該屬性'
                ]
              },
              {
                subtitle: 'grid-auto-columns：自動生成的行寬設定',
                content: [
                  'auto：默認值',
                  'max-content：所有網格元素大小跟隨最大的元素',
                  'min-content：所有網格元素大小跟隨最小的元素',
                  'minmax(min, max)：設置大於等與min, 小於等於max',
                  'fit-content()：相當於公式min(max-content,max(auto, argument))',
                  'length：使用自訂一的長度設置列的大小',
                  '%：百分比設置列的大小'
                ]
              },
              {
                subtitle: 'grid-auto-rows：自動生成的列高設定',
                content:['和grid-auto-columns一樣，但是縱向設定']
              },
              {
                subtitle: 'grid-auto-flow：控制自動放置的方向',
                content:[
                  'row：默認值，通過填充每一行來放置網格元素，必要時增加新列',
                  'column：通過填充每一列來放置網格元素，必要時增加新行',
                  'dense：自動補齊較小元素的中的空白，但可能倒致原來次序被打亂',
                  'row dense：按行來填充網格元素中前面留下的空白',
                  'column dense：按列來填充網格元素中前面留下的空白'
                ]
              },
              {
                subtitle: 'gap',
                content:['行與列的間距/間隔']
              },
              {
                subtitle: 'place-items：設置網格元素水平/垂直對齊方式',
                content:['start：放置在起始位置，預設為左上角','center：放置在網格容器的中間']
              },
              {
                subtitle: 'place-content：設置網格元素中子元素的對齊方式',
                content:['start：放置在起始位置，預設為容器頂部','center：將子元素放置在網格容器的中間']
              }
            ]
          }
        ]
      }
      try {
        const docSnap = await getDoc(noteRef)
        if(docSnap.exists()) {
          await updateDoc(noteRef, noteData)
          alert('Grid 筆記更新成功')
        }else {
          await setDoc(noteRef, noteData)
          alert('新增一筆Grid文件')
        }
      }catch(e) {
        console.error("上傳失敗:", e)
      }
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>筆記資料上傳</h2>
      <button onClick={addFlexboxNote}>上傳 Grid 筆記</button>
    </div>
  )
}
