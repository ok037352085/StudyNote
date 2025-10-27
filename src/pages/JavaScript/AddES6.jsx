import { db } from '../../firebase'
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore'

export default function AddNotes() {

  const addFlexboxNote = async () => {
    const noteRef = doc(db,'notes','javascript_es6')

    const noteData = {
        title: 'JavaScript ES6新語法特性',
        category: 'es6',
        slug: 'es6',
        updateAt: new Date(),
        description: 'JavaScript ES6 是JS語言新一代的標準規範，其中新增了許多新的語法及特性，甚至擴充更多API可以更容易使用，讓JS變得更加強大，更適合寫大型或複雜的應用程式。',
        sections: [
          {
            title: '宣告方式let、const',
            items: [
              {
                subtitle: 'let變數宣告',
                content: [
                  '宣告方式類似於var',
                  '變數不允許被重複宣告',
                  '只受區塊作用域（Block Scope）影響，意思是變數的作用範圍只在大括弧{}中有效，解決了var會自動宣告為全域變數的問題'
                ]
              },
              {
                subtitle: 'const常數宣告',
                content: [
                  '當宣告為一般的數據類型時，一定要賦值、不能再被修改',
                  '當宣告為物件或陣列時，內層屬性可以被修改或新增、代表const是指向固定的記憶體位址，與本身屬性無關，只是無法再讓本身指向另一個位址（變數）'
                ]
              }
            ]
          },
          {
            title: '解構賦值Destructuring Assignment',
            items: [
              {
                subtitle: '概念&用途：',
                content: [
                  '只要是從物件、陣列中提取資料，再指定傳入對應的變數中',
                  '傳統的方法只能透過迴圈迭代的方式傳值，使用解構可以直接找到對應的位置上的值'
                ]
              },
              {
                subtitle:'其他資料類型的解構賦值：',
                content:['字串','具有迭代器（Iterator）性質的資料類型，常見的有Set、Map(兩個都是ES6新產物)']
              },
              {
                subtitle:'基本使用：',
                content:[
                  '可以先宣告變數再解構賦值',
                  '如果解構失敗變數沒有對應值，就會變undefined',
                  '可以留空來略過某些值',
                  '在解構時允許給預設值'
                ]
              },
              {
                subtitle:'進階使用：',
                content:[
                  '交換變數的使用',
                  '與剩餘參數做結合',
                  '物件的先宣告後解構，需要在外層加小括號()，與陣列稍微不同',
                  '可以使用在函數中的參數和回傳值上，主要是把陣列、物件套用上去，直接取變數的值，內定的預設值也行'
                ]
              }
            ]
          },
          {
            title:'擴展運算子（Spread Operator）',
            items:[
              {
                subtitle:'概念與用途：',
                content:[
                  '主要是把陣列展開，轉化為多個逗號隔開的獨立參數',
                  '子運算仔由三個點...組成，後面加上要轉換的陣列（...array）',
                  '主要是用在執行函數時的參數列上',
                  '可直接取代函數的apply()方法',
                  '使用特性：擴展陣列本身，可以嵌入陣列中',
                  '可以用來複製陣列',
                  '合併、串聯多個陣列',
                  '將字串展開為單一字元陣列'
                ]
              }
            ]
          },
          {
            title:'剩餘參數（Rest參數）',
            items:[
              {
                subtitle:'主要用途：',
                content:[
                  'Rest參數是取得剩下的參數後，打包成一個陣列',
                  '由三個點...組成，後面加上陣列名，和擴展運算子類似，但兩者是相反的概念',
                  '主要是替代函數中的argument物件常用的獲取裡面陣列的功能'
                ]
              },
              {
                subtitle:'使用特性：',
                content:[
                  'rest參數必須是最後一個參數，否則會出錯',
                  '主要是放在函數中使用，但也能拿來解構賦值',
                  '進行解構賦值時，等號左邊可以用rest參數，右邊使用spread擴展運算子'
                ]
              }
            ]
          },
          {
            title:'箭頭函式Arrow Function',
            items:[
              {
                subtitle:'使用特性：',
                content:[
                  '基本語法為：函式參數 => 返回值的內容',
                  '擁有匿名韓式（anonymous function）的特性',
                  '若無參數或有多個參數，需要在參數部份加上括號()',
                  '若返回值或參數含有{}，像物件內容，外圈要用小括號()包裹',
                  '若箭頭後程式區塊為陳述式或多條語句，要加上大括號{}',
                  '非常適合簡化回調函式(callback function)',
                  '和一般函式一樣，參數可以有預設值、解構賦值、rest參數的功能',
                  '沒有arguments物件，需要使用rest參數代替'
                ]
              },
              {
                subtitle:'綁定this',
                content:[
                  '一般函式中的this物件的指向是可變的，會隨著外層運作的函式而改變',
                  '箭頭函式中的this是固定的，會被綁定在當時 "所定義的作用域中" '
                ]
              },
              {
                subtitle:'好處',
                content:[
                  '編寫內層函數想取用外層的this物件時，可以省略宣告變數let self=this的步驟',
                  '解決了在建立內層函數或填入回調函數時，裡面的this可能會指向全域物件window的問題'
                ]
              },
              {
                subtitle:'不可使用箭頭函式的情況',
                content:[
                  'DOM在處理監聽事件時，放入回調函數盡量不要使用箭頭函數，因為this不會隨監聽事件的DOM改變',
                  '定義物件屬性中的方法，或著定義建構函數的prototype方法，不能用箭頭函數定義，因為this不會指向物件或建構函數本身，而是全域window或外層作用域',
                  '定義建構函數一樣不能用箭頭函數定義，因為在定義完後，只要使用new產生此建構的物件就會報錯'
                ]
              }
            ]
          },
          {
            title:'Map物件，一種新的資料結構，每組資料都有對應的key和value，所以Map在意義上類似於物件',
            items:[
              {
                subtitle:'map陣列處理',
                content:[
                  '陣列使用map回傳的值組成新的陣列',
                  '不會改變原來的陣列，而是組成新的陣列',
                  '如果不回傳值則是undefined'
                ]
              },
              {
                subtitle:'map的操作方法',
                content:[
                  'const newArr = arr.map((value,index,array)=>{value * 2})',
                  'newArr為新的陣列',
                  '函式內部預設回傳三個值，value,inex,array',
                  'value為陣列中的單個元素',
                  'index為value的索引',
                  'array為舊的陣列（可省略）'
                ]
              }
            ]
          }
        ]
      }
      try {
        const docSnap = await getDoc(noteRef)
        if(docSnap.exists()) {
          await updateDoc(noteRef, noteData)
          alert('JavaScript ES6 筆記更新成功')
        }else {
          await setDoc(noteRef, noteData)
          alert('新增一筆JavaScript ES6文件')
        }
      }catch(e) {
        console.error("上傳失敗:", e)
      }
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>筆記資料上傳</h2>
      <button onClick={addFlexboxNote}>上傳 JavaScript ES6 筆記</button>
    </div>
  )
}
