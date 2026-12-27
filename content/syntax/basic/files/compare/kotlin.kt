import java.io.File

fun main() {
    val file = File("memo.txt")
    file.writeText("우유\n빵\n")   // 새로 쓰기. 있던 내용은 지워진다
    file.appendText("사과\n")      // 뒤에 이어 쓰기

    println(file.readText().trim())
    file.useLines { lines ->       // 한 줄씩. 끝나면 저절로 닫힌다
        for (line in lines) println("- $line")
    }

    println(File("없는파일.txt").exists())
    file.delete()
}
