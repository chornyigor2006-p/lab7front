import React, { Component } from 'react';

class Content extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isEl2Clicked: false,
      isEl3Clicked: false,
    };
  }

  toggleEl2 = () => {
    this.setState((prevState) => ({ isEl2Clicked: !prevState.isEl2Clicked }));
  };

  toggleEl3 = () => {
    this.setState((prevState) => ({ isEl3Clicked: !prevState.isEl3Clicked }));
  };

  render() {
    const { isEl2Clicked, isEl3Clicked } = this.state;

    return (
      <main>
        <section>
          {/* 2-й елемент */}
          <p
            id="element-2"
            className={isEl2Clicked ? 'clicked-state-1' : ''}
            onClick={this.toggleEl2}
            style={{ cursor: 'pointer' }}
          >
            Народився 2 червня 2006 року в місті Кропивницький, Кіровоградська область, Україна.
          </p>

          {/* 3-й елемент */}
          <p
            className={`element-3 ${isEl3Clicked ? 'clicked-state-2' : ''}`}
            onClick={this.toggleEl3}
            style={{ cursor: 'pointer' }}
          >
            Середню освіту здобув у загальноосвітній школі №23. Наразі навчаюся в університеті за спеціальністю «Комп'ютерна інженерія».
          </p>
        </section>

        <section>
          <h3>Мої хобі</h3>
          <ul>
            <li>Баскетбол</li>
            <li>Малювання</li>
            <li>Відеоігри</li>
          </ul>
        </section>

        <section>
          <h3>Улюблені книги та фільми</h3>
          <ol>
            <li>Чесно тільки аніме дивлюся останнім часом, може щось типу Доктор Стрендж?</li>
            <li>Згадав ще фільм Варкрафт по моїй улюбленій серії ігор</li>
            <li>Книга "Двадцять тисяч льє під водою"</li>
          </ol>
        </section>

        <section>
          <h3>Моє улюблене місто</h3>
          <p>
            Найбільше я запам'ятав Берлін, дуже величне місто з тупо гігантською кількістю різних статуй і пам'ятників.
          </p>
        </section>
      </main>
    );
  }
}

export default Content;